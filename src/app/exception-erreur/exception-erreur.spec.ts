import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExceptionErreur } from './exception-erreur';

describe('ExceptionErreur', () => {
  let component: ExceptionErreur;
  let fixture: ComponentFixture<ExceptionErreur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExceptionErreur],
    }).compileComponents();

    fixture = TestBed.createComponent(ExceptionErreur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
