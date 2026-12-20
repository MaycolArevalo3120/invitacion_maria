import { Injectable, signal, computed, effect } from '@angular/core';

interface Respuestas {
  acepta: boolean | null;
  fechas: string[];
  hora: string;
  antojos: string[];
  sorpresa: boolean;
}

const CLAVE = 'invitacion-respuestas';

@Injectable({ providedIn: 'root' })
export class Invitacion {
  private guardado = this.cargar();

  acepta   = signal<boolean | null>(this.guardado.acepta);
  fechas   = signal<string[]>(this.guardado.fechas);
  hora     = signal<string>(this.guardado.hora);
  antojos  = signal<string[]>(this.guardado.antojos);
  sorpresa = signal<boolean>(this.guardado.sorpresa);

  telefono = '50235969305';

  constructor() {
    // Se ejecuta cada vez que cambia cualquiera de los signals que lee
    effect(() => {
      const datos: Respuestas = {
        acepta: this.acepta(),
        fechas: this.fechas(),
        hora: this.hora(),
        antojos: this.antojos(),
        sorpresa: this.sorpresa(),
      };
      try {
        localStorage.setItem(CLAVE, JSON.stringify(datos));
      } catch { /* modo privado o sin espacio: no pasa nada */ }
    });
  }

  private cargar(): Respuestas {
    const vacio: Respuestas = { acepta: null, fechas: [], hora: '', antojos: [], sorpresa: false };
    try {
      const texto = localStorage.getItem(CLAVE);
      return texto ? { ...vacio, ...JSON.parse(texto) } : vacio;
    } catch {
      return vacio;
    }
  }

  reiniciar() {
    this.acepta.set(null);
    this.fechas.set([]);
    this.hora.set('');
    this.antojos.set([]);
    this.sorpresa.set(false);
  }

  linkWhatsApp(mensaje: string) {
    return `https://wa.me/${this.telefono}?text=${encodeURIComponent(mensaje)}`;
  }
}