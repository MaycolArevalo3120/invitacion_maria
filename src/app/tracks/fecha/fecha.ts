import { Component, inject, signal, input } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Invitacion } from '../../core/invitacion';

interface Dia {
  id: string;        // 2026-12-20
  dia: string;       // dom
  numero: number;    // 20
  mes: string;       // dic
  finde: boolean;
}

@Component({
  selector: 'app-fecha',
  imports: [FormsModule],
  templateUrl: './fecha.html',
})
export class Fecha {

  volver = input<string>(); 
  private router = inject(Router);
  protected inv = inject(Invitacion);

  otraFecha = signal('');

  dias: Dia[] = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);   // empieza mañana
    return {
      id: d.toISOString().slice(0, 10),
      dia: d.toLocaleDateString('es-GT', { weekday: 'short' }).replace('.', ''),
      numero: d.getDate(),
      mes: d.toLocaleDateString('es-GT', { month: 'short' }).replace('.', ''),
      finde: d.getDay() === 0 || d.getDay() === 6,
    };
  });

  etiqueta(d: Dia) {
    return `${d.dia} ${d.numero} ${d.mes}`;
  }

  estaElegido(d: Dia) {
    return this.inv.fechas().includes(this.etiqueta(d));
  }

  alternar(d: Dia) {
    const e = this.etiqueta(d);
    this.inv.fechas.update(lista =>
      lista.includes(e) ? lista.filter(x => x !== e) : [...lista, e]
    );
  }

  puedeSeguir() {
    return this.inv.fechas().length > 0 || this.otraFecha().trim() !== '';
  }

  seguir() {
    const otra = this.otraFecha().trim();
    if (otra && !this.inv.fechas().includes(otra)) {
      this.inv.fechas.update(lista => [...lista, otra]);
    }
    this.router.navigate(['/hora']);
    this.router.navigate([this.volver() === 'final' ? '/final' : '/antojos']);
  }
}