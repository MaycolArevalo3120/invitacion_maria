import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Antojos } from './antojos';

describe('Antojos', () => {
  let component: Antojos;
  let fixture: ComponentFixture<Antojos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Antojos],
    }).compileComponents();

    fixture = TestBed.createComponent(Antojos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
