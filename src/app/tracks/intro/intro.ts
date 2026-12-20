import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-intro',
  imports: [RouterLink],
  templateUrl: './intro.html',
})
export class Intro {
  nombre = 'MARIA SANDOVAL';              // ← cámbialo
  sonando = signal(false);

  // ← aquí escribes tu nota, una línea por frase
  nota: string[] = [
    'Cada que te veo detengo ese impulso de hablarte…',
    'siento que el policía me va a sacar a patadas por estar hablando contigo jajajaja. Por eso esta forma de hablar.',
    'En lo poco que has dejado ver y lo que compartes, justo eso me da curiosidad, la manera en la que ves la vida.',
    'Me pareció lindo ver cómo hasta la funda de tu teléfono refleja esa forma tan única de ti, donde hasta eso grita tu nombre y tu esencia.',
    'Con lo poquísimo que charlamos, ya sea física o virtualmente, siempre transmites una tranquilidad y una comodidad que dan ganas de no dejar de escucharte.',
    'Por esta razón, te invito a seguir con el siguiente Track.',
  ];


  play() {
    this.sonando.set(true);
  }
}