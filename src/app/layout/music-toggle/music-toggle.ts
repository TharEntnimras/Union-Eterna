import { Component, inject } from '@angular/core';
import { MusicService } from '../../core/music.service';

@Component({
  selector: 'app-music-toggle',
  templateUrl: './music-toggle.html',
  styleUrl: './music-toggle.scss',
})
export class MusicToggle {
  protected readonly music = inject(MusicService);

  protected toggle(): void {
    this.music.toggle();
  }
}
