import { Component, OnDestroy, afterNextRender, signal } from '@angular/core';
import { WEDDING } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';

@Component({
  selector: 'app-countdown',
  imports: [Branches],
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown implements OnDestroy {
  protected readonly wedding = WEDDING;
  protected readonly target = new Date(WEDDING.date);

  protected readonly days = signal(0);
  protected readonly hours = signal(0);
  protected readonly minutes = signal(0);
  protected readonly seconds = signal(0);
  protected readonly finished = signal(false);

  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    afterNextRender(() => {
      this.tick();
      this.timer = setInterval(() => this.tick(), 1000);
    });
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  protected pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  private tick(): void {
    const diff = this.target.getTime() - Date.now();
    if (diff <= 0) {
      this.finished.set(true);
      this.days.set(0);
      this.hours.set(0);
      this.minutes.set(0);
      this.seconds.set(0);
      return;
    }
    const total = Math.floor(diff / 1000);
    this.days.set(Math.floor(total / 86400));
    this.hours.set(Math.floor((total % 86400) / 3600));
    this.minutes.set(Math.floor((total % 3600) / 60));
    this.seconds.set(total % 60);
  }
}
