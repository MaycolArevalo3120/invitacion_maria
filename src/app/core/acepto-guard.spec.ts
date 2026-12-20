import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { aceptoGuard } from './acepto-guard';

describe('aceptoGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => aceptoGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
