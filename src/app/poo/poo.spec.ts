import { ComponentFixture, TestBed } from '@angular/core/testing';

import { POO } from './poo';

describe('POO', () => {
  let component: POO;
  let fixture: ComponentFixture<POO>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [POO],
    }).compileComponents();

    fixture = TestBed.createComponent(POO);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
