import { Injectable } from '@angular/core';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private lenis: Lenis | null = null;
  private reduced = false;
  private initialized = false;

  private readonly ticker = (time: number): void => {
    this.lenis?.raf(time * 1000);
  };

  init(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    this.lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    this.lenis.on('scroll', () => ScrollTrigger.update());
    gsap.ticker.add(this.ticker);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener('load', () => ScrollTrigger.refresh());
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }

  scrollTo(target: string | number | HTMLElement, offset = 0): void {
    this.init();
    if (this.lenis) {
      this.lenis.scrollTo(target, { offset, duration: 1.4 });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  lock(): void {
    this.lenis?.stop();
    document.documentElement.classList.add('is-locked');
  }

  unlock(): void {
    this.lenis?.start();
    document.documentElement.classList.remove('is-locked');
  }

  get isReduced(): boolean {
    return this.reduced;
  }
}
