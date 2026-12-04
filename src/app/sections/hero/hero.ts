import { Component, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollService } from '../../core/scroll.service';
import { WEDDING, img, srcset } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';
import { FloralArch } from '../../layout/floral-arch/floral-arch';

@Component({
  selector: 'app-hero',
  imports: [Branches, FloralArch],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly scroll = inject(ScrollService);

  protected readonly wedding = WEDDING;
  protected readonly kissImg = img('img-20250920-193452', 2000);
  protected readonly kissSrcset = srcset('img-20250920-193452');

  constructor() {
    afterNextRender(() => {
      const root = this.host.nativeElement as HTMLElement;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.registerPlugin(ScrollTrigger);
      const q = gsap.utils.selector(root);

      const intro = root.querySelector<HTMLElement>('.hero__intro');
      const reveal = root.querySelector<HTMLElement>('.hero__reveal');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from(q('.hero__branch'), { opacity: 0, duration: 1.8, stagger: 0.12 }, 0)
        .from(q('.floral-arch'), { autoAlpha: 0, duration: 1.6 }, 0)
        .from(q('.hero__kicker'), { y: 22, opacity: 0, duration: 0.9 }, 0.25)
        .from(q('.hero__script'), { y: 18, opacity: 0, duration: 0.8 }, 0.45)
        .from(q('.hero__word'), { yPercent: 118, opacity: 0, duration: 1.1, stagger: 0.16 }, 0.55)
        .from(
          q('.hero__amp'),
          { scale: 0, rotate: -40, opacity: 0, duration: 0.7, ease: 'back.out(2.2)' },
          1.05,
        )
        .from(q('.hero__rule'), { scaleX: 0, opacity: 0, duration: 0.8 }, 1.15)
        .from(q('.hero__sub'), { y: 20, opacity: 0, duration: 0.8, stagger: 0.12 }, 1.25)
        .from(q('.hero__actions'), { y: 18, opacity: 0, duration: 0.8 }, 1.5)
        .from(q('.hero__scroll'), { opacity: 0, duration: 0.6 }, 1.75);

      if (intro) {
        gsap.to(q('.hero__content'), {
          yPercent: -8,
          opacity: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: intro, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to(q('.floral-arch'), {
          yPercent: 5,
          rotate: 1.2,
          ease: 'none',
          scrollTrigger: { trigger: intro, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to(q('.hero__scroll'), {
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: intro, start: 'top top', end: '25% top', scrub: true },
        });
      }

      if (reveal) {
        // Las ramas se abren y la foto del beso aparece poco a poco.
        gsap.fromTo(
          q('.hero__portrait'),
          { autoAlpha: 0, scale: 0.9, y: 70 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: { trigger: reveal, start: 'top 92%', end: 'top 42%', scrub: 0.6 },
          },
        );
        gsap.fromTo(
          q('.hero__glow'),
          { opacity: 1, scale: 1.18 },
          {
            opacity: 0.3,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: reveal, start: 'top 92%', end: 'top 40%', scrub: true },
          },
        );
      }
    });
  }

  protected go(id: string, event: Event): void {
    event.preventDefault();
    this.scroll.scrollTo('#' + id, -64);
  }
}
