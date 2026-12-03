import { Component } from '@angular/core';
import { WEDDING } from '../../core/wedding-data';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  protected readonly faq = WEDDING.faq;
}
