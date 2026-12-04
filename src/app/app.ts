import { Component, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollService } from './core/scroll.service';
import { MusicService } from './core/music.service';
import { Nav } from './layout/nav/nav';
import { MusicToggle } from './layout/music-toggle/music-toggle';
import { Hero } from './sections/hero/hero';
import { Countdown } from './sections/countdown/countdown';
import { Invitation } from './sections/invitation/invitation';
import { Story } from './sections/story/story';
import { Details } from './sections/details/details';
import { Gallery } from './sections/gallery/gallery';
import { Rsvp } from './sections/rsvp/rsvp';
import { LocationSection } from './sections/location/location';
import { Faq } from './sections/faq/faq';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    Nav,
    MusicToggle,
    Hero,
    Countdown,
    Invitation,
    Story,
    Details,
    Gallery,
    Rsvp,
    LocationSection,
    Faq,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly scroll = inject(ScrollService);
  private readonly music = inject(MusicService);

  constructor() {
    afterNextRender(() => {
      this.scroll.init();
      this.music.init();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.registerPlugin(ScrollTrigger);

      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Ramas verde-dorado que se deslizan de forma orgánica por cada vista.
      const branches = gsap.utils.toArray<HTMLElement>('[data-branch]');
      branches.forEach((el) => {
        const speed = Number.parseFloat(el.dataset['branchSpeed'] ?? '-0.12');
        const trigger = el.closest('section') ?? el;
        const drift = speed * 100 * 0.55;
        const sway = Math.max(-9, Math.min(9, -speed * 34));

        // La rama completa se desplaza en diagonal con el scroll.
        gsap.to(el, {
          yPercent: speed * 100,
          xPercent: drift,
          ease: 'none',
          scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
        });

        // El follaje balancea de forma independiente para un movimiento vivo.
        const svg = el.querySelector('svg');
        if (svg) {
          gsap.to(svg, {
            rotation: sway,
            transformOrigin: '50% 100%',
            ease: 'none',
            scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
      });
    });
  }
}
