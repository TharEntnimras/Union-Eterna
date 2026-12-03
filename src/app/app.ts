import { Component, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollService } from './core/scroll.service';
import { Nav } from './layout/nav/nav';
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

  constructor() {
    afterNextRender(() => {
      this.scroll.init();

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
    });
  }
}
