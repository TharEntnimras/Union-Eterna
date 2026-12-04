import { Component } from '@angular/core';

/**
 * Rama decorativa (salvia + dorado) para enmarcar las vistas.
 * El posicionamiento/rotación se controla desde la sección que la usa
 * mediante clases en el host (<app-branches class="...">).
 */
@Component({
  selector: 'app-branches',
  templateUrl: './branches.html',
  styleUrl: './branches.scss',
})
export class Branches {}
