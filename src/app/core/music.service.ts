import { Injectable, signal } from '@angular/core';

/**
 * Música de fondo de la invitación.
 *
 * Estrategia para móviles (donde el autoplay con sonido está bloqueado):
 *  1. Intentamos reproducir con sonido al cargar (funciona en escritorio).
 *  2. Si el navegador lo bloquea, arrancamos la reproducción SILENCIADA
 *     (permitido en la mayoría de móviles) para que el audio quede cargado
 *     y en marcha.
 *  3. En la primera interacción del visitante (toque, tecla o scroll)
 *     quitamos el silencio: el sonido empieza al instante, sin buffering.
 */
@Injectable({ providedIn: 'root' })
export class MusicService {
  private static readonly SRC = 'audio/un-pacto-con-dios.mp3';
  private static readonly VOLUME = 0.45;

  /** Intención del visitante: música activada o no. */
  readonly enabled = signal(true);
  /** Estado real del audio (reproduciendo o no, aunque sea silenciado). */
  readonly playing = signal(false);

  private audio?: HTMLAudioElement;
  private initialized = false;
  private attempting = false;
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
    audio.addEventListener('playing', () => this.playing.set(true));
    audio.addEventListener('play', () => this.playing.set(true));
    audio.addEventListener('pause', () => this.playing.set(false));
    // En el DOM (oculto) para máxima compatibilidad en móviles.
    audio.style.display = 'none';
    audio.setAttribute('aria-hidden', 'true');
    document.body.appendChild(audio);
    audio.load();
    this.audio = audio;

    // Reintento en cuanto hay datos suficientes (cubre arranques tempranos).
    audio.addEventListener('loadeddata', () => this.attempt(), { once: true });

    // Desbloqueo en la primera interacción (ignora el botón de música,
    // que gestiona su propio gesto en toggle()).
    const unlock = (event: Event): void => {
      const target = event.target as Element | null;
      if (target && typeof target.closest === 'function' && target.closest('[data-music-toggle]')) {
        return;
      }
      void this.unlockAudio();
    };

    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('scroll', unlock, { passive: true, capture: true });
    window.addEventListener('keydown', unlock);

    this.cleanup = () => {
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('scroll', unlock, true);
      window.removeEventListener('keydown', unlock);
      this.cleanup = undefined;
    };

    this.attempt();
  }

  toggle(): void {
    const audio = this.audio;
    if (!audio) return;

    // Encender o reanudar con sonido.
    if (!this.enabled() || audio.paused) {
      this.enabled.set(true);
      audio.muted = false;
      audio.volume = MusicService.VOLUME;
      void audio
        .play()
        .then(() => this.cleanup?.())
        .catch(() => {
          /* esperamos otra interacción */
        });
      return;
    }

    // Ya suena pero en silencio (autoplay silencioso): damos sonido.
    if (audio.muted) {
      audio.muted = false;
      audio.volume = MusicService.VOLUME;
      void audio.play().catch(() => {
        /* nada */
      });
      return;
    }

    // Suena con sonido: pausamos.
    this.enabled.set(false);
    audio.pause();
  }

  /** Intenta autoplay con sonido y, si se bloquea, silenciado. */
  private attempt(): void {
    const audio = this.audio;
    if (!audio || !this.enabled() || this.attempting) return;
    this.attempting = true;

    audio.muted = false;
    audio.volume = MusicService.VOLUME;
    audio
      .play()
      .then(() => {
        this.playing.set(true);
        this.cleanup?.();
      })
      .catch(() => {
        // Sonido bloqueado: probamos silenciado (habitual en móviles).
        audio.muted = true;
        audio
          .play()
          .then(() => this.playing.set(true))
          .catch(() => {
            /* esperamos una interacción */
          })
          .finally(() => {
            this.attempting = false;
          });
      });
  }

  private async unlockAudio(): Promise<void> {
    const audio = this.audio;
    if (!audio || !this.enabled()) return;

    if (audio.muted) {
      audio.muted = false;
      audio.volume = MusicService.VOLUME;
    }

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        return;
      }
    }

    if (!audio.paused && !audio.muted) {
      this.playing.set(true);
      this.cleanup?.();
    }
  }
}
