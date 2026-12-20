import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmarAsistencia } from './confirmar-asistencia';

describe('ConfirmarAsistencia', () => {
  let component: ConfirmarAsistencia;
  let fixture: ComponentFixture<ConfirmarAsistencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmarAsistencia],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmarAsistencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
