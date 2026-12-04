import { Injectable, signal } from '@angular/core';

/**
 * Música de fondo de la invitación.
 * Intenta reproducir automáticamente al cargar; si el navegador lo bloquea,
 * arranca en la primera interacción del visitante (toque, tecla o scroll).
 */
@Injectable({ providedIn: 'root' })
export class MusicService {
  private static readonly SRC = 'audio/un-pacto-con-dios.mp3';
  private static readonly VOLUME = 0.45;

  /** Intención del visitante: música activada o no. */
  readonly enabled = signal(true);
  /** Estado real del audio (reproduciendo o no). */
  readonly playing = signal(false);

  private audio?: HTMLAudioElement;
  private initialized = false;
  private removeGesture?: () => void;

  init(): void {
    if (this.initialized || typeof window === 'undefined' || typeof Audio === 'undefined') {
      return;
    }
    this.initialized = true;

    const audio = new Audio(MusicService.SRC);
    audio.loop = true;
    audio.volume = MusicService.VOLUME;
    audio.preload = 'auto';
    audio.addEventListener('play', () => this.playing.set(true));
    audio.addEventListener('pause', () => this.playing.set(false));
    this.audio = audio;

    // Intentamos el autoplay directo (puede ser bloqueado por el navegador).
    this.tryPlay();

    // Respaldo: iniciar en la primera interacción del visitante.
    const gesture = (): void => {
      if (this.enabled()) this.tryPlay();
      if (this.playing()) this.removeGesture?.();
    };

    window.addEventListener('pointerdown', gesture, { passive: true });
    window.addEventListener('keydown', gesture);
    window.addEventListener('touchstart', gesture, { passive: true });
    window.addEventListener('scroll', gesture, { passive: true, capture: true });

    this.removeGesture = () => {
      window.removeEventListener('pointerdown', gesture);
      window.removeEventListener('keydown', gesture);
      window.removeEventListener('touchstart', gesture);
      window.removeEventListener('scroll', gesture, true);
      this.removeGesture = undefined;
    };
  }

  toggle(): void {
    const next = !this.enabled();
    this.enabled.set(next);
    if (next) {
      this.tryPlay();
    } else {
      this.audio?.pause();
    }
  }

  private tryPlay(): void {
    const audio = this.audio;
    if (!audio || !this.enabled()) return;
    const promise = audio.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        /* Bloqueado por el navegador: esperamos una interacción. */
      });
    }
  }
}
