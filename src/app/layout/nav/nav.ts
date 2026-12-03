import { Component, OnDestroy, signal, inject, afterNextRender } from '@angular/core';
import { ScrollService } from '../../core/scroll.service';

interface NavLink {
  id: string;
  label: string;
}

@Component({
  selector: 'app-nav',
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav implements OnDestroy {
  private readonly scroll = inject(ScrollService);

  protected readonly links: NavLink[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'historia', label: 'Historia' },
    { id: 'detalles', label: 'Detalles' },
    { id: 'galeria', label: 'Galería' },
    { id: 'lugar', label: 'Lugar' },
    { id: 'faq', label: 'FAQ' },
  ];

  protected readonly open = signal(false);
  protected readonly progress = signal(0);
  protected readonly active = signal('inicio');
  protected readonly scrolled = signal(false);

  private cleanup?: () => void;

  constructor() {
    afterNextRender(() => {
      let raf = 0;
      const onScroll = (): void => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const doc = document.documentElement;
          const max = doc.scrollHeight - window.innerHeight;
          this.progress.set(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
          this.scrolled.set(window.scrollY > 80);
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
      );

      for (const link of this.links) {
        const el = document.getElementById(link.id);
        if (el) observer.observe(el);
      }

      this.cleanup = () => {
        window.removeEventListener('scroll', onScroll);
        observer.disconnect();
        if (raf) cancelAnimationFrame(raf);
      };
    });
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }

  protected toggle(): void {
    const next = !this.open();
    this.open.set(next);
    if (next) {
      this.scroll.lock();
    } else {
      this.scroll.unlock();
    }
  }

  protected go(id: string, event: Event): void {
    event.preventDefault();
    if (this.open()) {
      this.open.set(false);
      this.scroll.unlock();
    }
    this.scroll.scrollTo('#' + id, -64);
  }
}
