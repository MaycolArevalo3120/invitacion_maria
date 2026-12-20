import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hora } from './hora';

describe('Hora', () => {
  let component: Hora;
  let fixture: ComponentFixture<Hora>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hora],
    }).compileComponents();

    fixture = TestBed.createComponent(Hora);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
