import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Invitacion } from '../../core/invitacion';

interface Linea {
  num: string;
  titulo: string;
  valor: string;
  ruta: string;
}

@Component({
  selector: 'app-final',
  imports: [RouterLink],
  templateUrl: './final.html',
})
export class Final {
  protected inv = inject(Invitacion);

  // ← tu nota de cierre, una frase por línea
nota: string[] = [
  'Gracias por escuchar este pequeño álbum hasta el final.',
  'El siguiente track se empezará a grabar...',
];

  tracklist = computed<Linea[]>(() => [
    { num: '03', titulo: 'Cuándo',     valor: this.inv.fechas().join(', ') || '—', ruta: '/fecha' },
    { num: '04', titulo: 'A qué hora', valor: this.inv.hora() || '—',              ruta: '/hora' },
    {
      num: '05',
      titulo: 'Antojos',
      valor: this.inv.sorpresa() ? 'Sorpréndeme ✨' : (this.inv.antojos().join(', ') || '—'),
      ruta: '/antojos',
    },
  ]);

  mensaje = computed(() =>
    `Hola 🙂 Ya vi tu invitación y sí me gustaría salir contigo.\n\n` +
    `📅 Cuándo: ${this.tracklist()[0].valor}\n` +
    `🕐 Hora: ${this.tracklist()[1].valor}\n` +
    `🍰 Antojos: ${this.tracklist()[2].valor}`
  );

  link = computed(() => this.inv.linkWhatsApp(this.mensaje()));
}