import { Component, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { celebrate } from '../../core/confetti';
import { WEDDING } from '../../core/wedding-data';
import { Branches } from '../../layout/branches/branches';

@Component({
  selector: 'app-rsvp',
  imports: [ReactiveFormsModule, Branches],
  templateUrl: './rsvp.html',
  styleUrl: './rsvp.scss',
})
export class Rsvp {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly wedding = WEDDING;
  protected readonly rsvp = WEDDING.rsvp;
  protected readonly gifts = WEDDING.gifts;

  protected readonly submitted = signal(false);
  protected readonly guestsOptions = [1, 2, 3, 4, 5, 6];

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    attendance: this.fb.control<'si' | 'no'>('si'),
    guests: 2,
    song: '',
    message: '',
  });

  protected get nameInvalid(): boolean {
    const control = this.form.controls.name;
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const lines = [
      'Hola Kevin y Sandra 💛',
      `Soy ${value.name.trim()}.`,
      value.attendance === 'si'
        ? `¡Confirmo mi asistencia! Seremos ${value.guests} ${value.guests === 1 ? 'persona' : 'personas'}.`
        : 'Lamentablemente no podré asistir, pero les deseo todo el amor del mundo.',
      value.song.trim() ? `🎵 Canción que no puede faltar: ${value.song.trim()}` : '',
      value.message.trim() ? `💌 Mensaje: ${value.message.trim()}` : '',
    ].filter(Boolean);

    const url = `https://wa.me/${this.rsvp.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
    this.submitted.set(true);
    celebrate();
  }

  protected reset(): void {
    this.form.reset({ name: '', attendance: 'si', guests: 2, song: '', message: '' });
    this.submitted.set(false);
  }
}
