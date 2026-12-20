import { Routes } from '@angular/router';
import { Portada } from './features/portada/portada';
import { Intro } from './tracks/intro/intro';
import { Pregunta } from './tracks/pregunta/pregunta';
import { Fecha } from './tracks/fecha/fecha';
import { Hora } from './tracks/hora/hora';
import { Antojos } from './tracks/antojos/antojos';
import { Final } from './tracks/final/final';

export const routes: Routes = [
  { path: '',         component: Intro },
  { path: 'pregunta', component: Pregunta },
  { path: 'fecha',    component: Fecha },
  { path: 'hora',     component: Hora },
  { path: 'antojos',  component: Antojos },
  { path: 'final',    component: Final },
  { path: '**', redirectTo: '' },
];