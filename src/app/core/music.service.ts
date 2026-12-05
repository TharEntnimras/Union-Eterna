import { Injectable, signal } from '@angular/core';

/**
 * Música de fondo de la invitación.
 *
 * Nota sobre navegadores: por política de autoplay, el audio con sonido solo
 * puede empezar tras un GESTO del usuario (clic, toque o tecla). La rueda del
 * ratón / scroll no cuenta como gesto, por eso ningún sitio puede arrancar
 * audio audible solo con hacer scroll en escritorio.
 *
 * Estrategia:
 *  1. Al cargar intentamos reproducir (funciona si el navegador ya lo permite).
 *  2. Escuchamos el PRIMER gesto en cualquier parte de la página
 *     (clic, toque, tecla...) y arrancamos al instante, sin buffering.
 *  3. En móvil, deslizar para hacer scroll dispara el toque (touchstart/touchend),
 *     así que la música empieza al desplazarse.
 */
@Injectable({ providedIn: 'root' })
export class MusicService {
  private static readonly SRC = 'audio/un-pacto-con-dios.mp3';
  private static readonly VOLUME = 0.45;
  private static readonly GESTURES = [
    'pointerdown',
    'pointerup',
    'mousedown',
    'touchstart',
    'touchend',
    'keydown',
    'click',
  ] as const;

  /** Intención del visitante: música activada o no. */
  readonly enabled = signal(true);
  /** Estado real del audio (reproduciendo o no). */
  readonly playing = signal(false);
  /** El audio se está escuchando con sonido (no bloqueado ni silenciado). */
  readonly audible = signal(false);

  private audio?: HTMLAudioElement;
  private initialized = false;
  private lastWeakAttempt = 0;
  private cleanup?: () => void;

  init(): void {
    if (this.initialized || typeof window === 'undefined' || typeof Audio === 'undefined') {
      return;
    }
    this.initialized = true;

    const audio = new Audio();
    audio.src = MusicService.SRC;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = MusicService.VOLUME;
    audio.setAttribute('playsinline', '');
    audio.setAttribute('aria-hidden', 'true');
    // Oculto pero "renderizado" (display:none puede afectar al autoplay).
    Object.assign(audio.style, {
      position: 'fixed',
      left: '-9999px',
      bottom: '0',
      width: '1px',
      height: '1px',
      opacity: '0',
      pointerEvents: 'none',
    });
    audio.addEventListener('playing', () => this.playing.set(true));
    audio.addEventListener('play', () => this.playing.set(true));
    audio.addEventListener('pause', () => this.playing.set(false));
    document.body.appendChild(audio);
    audio.load();
    this.audio = audio;

    this.tryPlay(true);
    audio.addEventListener('loadeddata', () => this.tryPlay(true), { once: true });

    // El botón de música gestiona su propio gesto en toggle().
    const isMusicButton = (event: Event): boolean => {
      const target = event.target as Element | null;
      return !!target && typeof target.closest === 'function' && !!target.closest('[data-music-toggle]');
    };

    // Gestos válidos: arrancan al instante.
    const onGesture = (event: Event): void => {
      if (isMusicButton(event)) return;
      this.tryPlay(true);
    };
    // Rueda/scroll: intentamos (algunos navegadores lo permiten), con throttle.
    const onScroll = (event: Event): void => {
      if (isMusicButton(event)) return;
      this.tryPlay(false);
    };

    for (const type of MusicService.GESTURES) {
      window.addEventListener(type, onGesture, { passive: true });
    }
    window.addEventListener('wheel', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });

    this.cleanup = () => {
      for (const type of MusicService.GESTURES) {
        window.removeEventListener(type, onGesture);
      }
      window.removeEventListener('wheel', onScroll);
      window.removeEventListener('scroll', onScroll, true);
      this.cleanup = undefined;
    };
  }

  toggle(): void {
    const audio = this.audio;
    if (!audio) return;

    if (this.audible() && !audio.paused) {
      this.enabled.set(false);
      audio.pause();
      this.audible.set(false);
      return;
    }

    this.enabled.set(true);
    this.tryPlay(true);
  }

  /**
   * Intenta reproducir con sonido.
   * @param strong `true` en gestos reales (sin throttle) / `false` en scroll.
   */
  private tryPlay(strong: boolean): void {
    const audio = this.audio;
    if (!audio || !this.enabled()) return;
    if (!audio.paused && !audio.muted) {
      this.onAudible();
      return;
    }

    if (!strong) {
      const now = Date.now();
      if (now - this.lastWeakAttempt < 400) return;
      this.lastWeakAttempt = now;
    }

    audio.muted = false;
    audio.volume = MusicService.VOLUME;
    audio
      .play()
      .then(() => this.onAudible())
      .catch(() => {
        /* bloqueado: otro gesto lo reintentará */
      });
  }

  private onAudible(): void {
    this.playing.set(true);
    this.audible.set(true);
    this.cleanup?.();
  }
}
