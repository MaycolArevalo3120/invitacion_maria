import { Component, input, signal, computed, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-cuenta-regresiva',
  templateUrl: './cuenta-regresiva.html',
  styleUrl: './cuenta-regresiva.css',
})
export class CuentaRegresiva implements OnDestroy {
  fecha = input.required<Date>();          // antes: @Input() fecha!: Date;

  private ahora = signal(Date.now());
  private timer = setInterval(() => this.ahora.set(Date.now()), 1000);

  restante = computed(() => {
    const ms = Math.max(this.fecha().getTime() - this.ahora(), 0);
    return {
      dias: Math.floor(ms / 86_400_000),
      horas: Math.floor(ms / 3_600_000) % 24,
      minutos: Math.floor(ms / 60_000) % 60,
      segundos: Math.floor(ms / 1000) % 60,
    };
  });

  ngOnDestroy() { clearInterval(this.timer); }
}