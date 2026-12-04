import { Component } from '@angular/core';
import { WEDDING } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';

@Component({
  selector: 'app-faq',
  imports: [Branches],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  protected readonly faq = WEDDING.faq;
}
