import { Component, inject, signal, computed, input } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Invitacion } from '../../core/invitacion';

interface Grupo {
  titulo: string;
  opciones: Opcion[];
}

interface Opcion {
  texto: string;
  img: string;
}



@Component({
  selector: 'app-antojos',
  imports: [FormsModule],
  templateUrl: './antojos.html',
})
export class Antojos {
  private router = inject(Router);
  protected inv = inject(Invitacion);
  volver = input<string>(); 

  grupos: Grupo[] = [
  {
    titulo: '¿Qué se te antoja?',
    opciones: [
      { texto: 'Café',         img: 'cafe' },
      { texto: 'Postres',      img: 'postres' },
      { texto: 'Pizza',        img: 'pizza' },
      { texto: 'Sushi',        img: 'sushi' },
      { texto: 'Tacos',        img: 'tacos' },
      { texto: 'Hamburguesas', img: 'hamburguesa' },
      { texto: 'Panadería',    img: 'panaderia' },
      { texto: 'Helado',       img: 'helado' },
    ],
  },
  {
    titulo: '¿Qué tipo de lugar?',
    opciones: [
      { texto: 'Con plantas',              img: 'plantas' },
      { texto: 'Con lucecitas',            img: 'lucecitas' },
      { texto: 'Para ver el atardecer',    img: 'atardecer' },
      { texto: 'Con buena música',         img: 'musica' },
      { texto: 'Tranquilo para platicar',  img: 'platicar' },
      { texto: 'Al aire libre',            img: 'aire-libre' },
    ],
  },
];

  otro = signal('');

  estaElegido(op: string) {
    return this.inv.antojos().includes(op);
  }

  alternar(op: string) {
    this.inv.antojos.update(lista =>
      lista.includes(op) ? lista.filter(x => x !== op) : [...lista, op]
    );
  }

  alternarSorpresa() {
    this.inv.sorpresa.update(v => !v);
  }

  puedeSeguir = computed(() =>
    this.inv.sorpresa() || this.inv.antojos().length > 0 || this.otro().trim() !== ''
  );

  seguir() {
  const extra = this.otro().trim();
  if (extra && !this.inv.antojos().includes(extra)) {
    this.inv.antojos.update(lista => [...lista, extra]);
  }
  this.router.navigate(['/final']);
}
  
}