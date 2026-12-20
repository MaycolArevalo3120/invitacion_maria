import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Invitacion } from '../../core/invitacion';

@Component({
  selector: 'app-pregunta',
  templateUrl: './pregunta.html',
})
export class Pregunta {
  private router = inject(Router);      // antes: constructor(private router: Router)
  protected inv = inject(Invitacion);

  dijoQueNo = signal(false);

  si() {
    this.inv.acepta.set(true);
    this.router.navigate(['/fecha']);
  }

  no() {
    this.inv.acepta.set(false);
    this.dijoQueNo.set(true);
  }
}