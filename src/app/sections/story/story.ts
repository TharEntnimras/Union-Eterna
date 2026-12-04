import { Component, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING, img, srcset } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';

@Component({
  selector: 'app-story',
  imports: [Branches],
  templateUrl: './story.html',
  styleUrl: './story.scss',
})
export class Story {
  private readonly host = inject(ElementRef<HTMLElement>);

  protected readonly story = WEDDING.story;
  protected readonly img = img;
  protected readonly srcset = srcset;

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const root = this.host.nativeElement as HTMLElement;
      const images = root.querySelectorAll<HTMLImageElement>('.story__media img');
      images.forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: image.parentElement ?? image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    });
  }
}
