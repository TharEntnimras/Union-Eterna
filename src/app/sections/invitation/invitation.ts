import { Component } from '@angular/core';
import { WEDDING } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';

@Component({
  selector: 'app-invitation',
  imports: [Branches],
  templateUrl: './invitation.html',
  styleUrl: './invitation.scss',
})
export class Invitation {
  protected readonly wedding = WEDDING;
}
