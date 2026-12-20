import { Component } from '@angular/core';
import { CuentaRegresiva } from '../../shared/cuenta-regresiva/cuenta-regresiva';

@Component({
  imports: [CuentaRegresiva],
  selector: 'app-portada',
  styleUrl: './portada.css',
  templateUrl: './portada.html',
})
export class Portada {
  fechaEvento = new Date('2027-03-20T16:00:00');
}
