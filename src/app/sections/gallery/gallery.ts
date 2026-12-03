import {
  Component,
  ElementRef,
  HostListener,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollService } from '../../core/scroll.service';
import { GalleryItem, WEDDING, img, srcset } from '../../core/wedding-data';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly scroll = inject(ScrollService);

  protected readonly items = WEDDING.gallery;
  protected readonly img = img;
  protected readonly srcset = srcset;
  protected readonly selected = signal<GalleryItem | null>(null);

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.registerPlugin(ScrollTrigger);

      const root = this.host.nativeElement as HTMLElement;
      const track = root.querySelector<HTMLElement>('.gallery__track');
      if (!track) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        const section = root.querySelector<HTMLElement>('.gallery');
        section?.classList.add('is-pinned');

        const distance = (): number =>
          Math.max(0, track.scrollWidth - window.innerWidth + 48);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => '+=' + distance(),
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          section?.classList.remove('is-pinned');
        };
      });
    });
  }

  protected open(item: GalleryItem): void {
    this.selected.set(item);
    this.scroll.lock();
  }

  protected close(): void {
    if (!this.selected()) return;
    this.selected.set(null);
    this.scroll.unlock();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close();
  }
}
