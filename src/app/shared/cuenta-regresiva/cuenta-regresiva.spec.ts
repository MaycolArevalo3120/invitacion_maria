import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CuentaRegresiva } from './cuenta-regresiva';

describe('CuentaRegresiva', () => {
  let component: CuentaRegresiva;
  let fixture: ComponentFixture<CuentaRegresiva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuentaRegresiva],
    }).compileComponents();

    fixture = TestBed.createComponent(CuentaRegresiva);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
