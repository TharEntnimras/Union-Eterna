import { Component, inject } from '@angular/core';
import { ScrollService } from '../../core/scroll.service';
import { WEDDING } from '../../core/wedding-data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly scroll = inject(ScrollService);

  protected readonly wedding = WEDDING;

  protected get shareUrl(): string {
    const link = typeof window !== 'undefined' ? window.location.href : '';
    const text = `¡Nos casamos! 💛 Kevin & Sandra · 19.12.2026 · Restaurante Kawsay, La Paz.\n${link}`;
    return 'https://wa.me/?text=' + encodeURIComponent(text);
  }

  protected toTop(event: Event): void {
    event.preventDefault();
    this.scroll.scrollTo(0);
  }
}
