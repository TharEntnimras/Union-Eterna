import { Component, inject } from '@angular/core';
import { ScrollService } from '../../core/scroll.service';
import { WEDDING } from '../../core/wedding-data';

@Component({
  selector: 'app-details',
  templateUrl: './details.html',
  styleUrl: './details.scss',
})
export class Details {
  private readonly scroll = inject(ScrollService);

  protected readonly wedding = WEDDING;
  protected readonly dressCode = WEDDING.dressCode;
  protected readonly itinerary = WEDDING.itinerary;

  protected go(id: string, event: Event): void {
    event.preventDefault();
    this.scroll.scrollTo('#' + id, -64);
  }
}
