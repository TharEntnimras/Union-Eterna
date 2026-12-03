import { Component, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollService } from '../../core/scroll.service';
import { WEDDING, img, srcset } from '../../core/wedding-data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly scroll = inject(ScrollService);

  protected readonly wedding = WEDDING;
  protected readonly heroImg = img('img-20260425-182911', 2000);
  protected readonly heroSrcset = srcset('img-20260425-182911');
  protected readonly heroMobileImg = img('img-20251226-150621', 1400);
  protected readonly heroMobileSrcset = srcset('img-20251226-150621');

  constructor() {
    afterNextRender(() => {
      const root = this.host.nativeElement as HTMLElement;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.registerPlugin(ScrollTrigger);
      const q = gsap.utils.selector(root);

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from(q('.hero__bg img'), { scale: 1.22, duration: 2.4, ease: 'power2.out' }, 0)
        .from(q('.hero__frame'), { opacity: 0, duration: 1 }, 0.15)
        .from(q('.hero__corner'), { opacity: 0, scale: 0.4, duration: 0.6, stagger: 0.08 }, 0.5)
        .from(q('.hero__kicker'), { y: 26, opacity: 0, duration: 0.8 }, 0.55)
        .from(q('.hero__word'), { yPercent: 118, opacity: 0, duration: 1.1, stagger: 0.16 }, 0.65)
        .from(
          q('.hero__amp'),
          { scale: 0, rotate: -40, opacity: 0, duration: 0.7, ease: 'back.out(2.2)' },
          1.1,
        )
        .from(q('.hero__sub'), { y: 22, opacity: 0, duration: 0.8, stagger: 0.12 }, 1.2)
        .from(q('.hero__actions'), { y: 20, opacity: 0, duration: 0.8 }, 1.5)
        .from(q('.hero__scroll'), { opacity: 0, duration: 0.6 }, 1.8);

      gsap.to(q('.hero__bg'), {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(q('.hero__content'), {
        yPercent: -10,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(q('.hero__scroll'), {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: '25% top', scrub: true },
      });
    });
  }

  protected go(id: string, event: Event): void {
    event.preventDefault();
    this.scroll.scrollTo('#' + id, -64);
  }
}
