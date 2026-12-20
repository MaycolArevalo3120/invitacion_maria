import { Component, inject, signal, computed,input  } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Invitacion } from '../../core/invitacion';

interface Momento {
  id: string;
  nombre: string;
  rango: string;
  icono: string;
  nota: string;
}

@Component({
  selector: 'app-hora',
  imports: [FormsModule],
  templateUrl: './hora.html',
})
export class Hora {
  private router = inject(Router);
  private inv = inject(Invitacion);

  constructor() {
  const previo = this.inv.hora();             // ej. "Tarde · 16:30"
  if (previo) {
    const [nombre, exacta] = previo.split(' · ');
    this.elegido.set(this.momentos.find(m => m.nombre === nombre) ?? null);
    this.horaExacta.set(exacta ?? '');
  }
}

  momentos: Momento[] = [
    { id: 'manana', nombre: 'Mañana', rango: '8:00 – 12:00',  icono: '☀️', nota: 'un café tranquilo' },
    { id: 'tarde',  nombre: 'Tarde',  rango: '12:00 – 18:00', icono: '🌤️', nota: 'golden hour' },
    { id: 'noche',  nombre: 'Noche',  rango: '18:00 en adelante', icono: '🌙', nota: 'con lucecitas' },
  ];

  elegido = signal<Momento | null>(null);
  horaExacta = signal('');

  // se recalcula solo cuando cambia "elegido" o "horaExacta"
  resultado = computed(() => {
    const m = this.elegido();
    if (!m) return '';
    return this.horaExacta() ? `${m.nombre} · ${this.horaExacta()}` : m.nombre;
  });

  elegir(m: Momento) {
    this.elegido.set(m);
  }

  volver = input<string>();   // ← se llena solo con ?volver=final

  seguir() {
    this.inv.hora.set(this.resultado());
    this.router.navigate([this.volver() === 'final' ? '/final' : '/antojos']);
  }
}