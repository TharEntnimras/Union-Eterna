import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { WEDDING } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';

@Component({
  selector: 'app-location',
  imports: [Branches],
  templateUrl: './location.html',
  styleUrl: './location.scss',
})
export class LocationSection {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly wedding = WEDDING;
  protected readonly venue = WEDDING.venue;
  protected readonly calendar = WEDDING.calendar;
  protected readonly mapSrc = this.sanitizer.bypassSecurityTrustResourceUrl(
    WEDDING.venue.mapsEmbed,
  );
  protected readonly qrImage = 'images/qr-kawsay.png';
  protected readonly mapActive = signal(false);
  protected readonly mapLoaded = signal(false);
}
