import { Component } from '@angular/core';
import { WEDDING } from '../../core/wedding-data';

@Component({
  selector: 'app-invitation',
  templateUrl: './invitation.html',
  styleUrl: './invitation.scss',
})
export class Invitation {
  protected readonly wedding = WEDDING;
}
