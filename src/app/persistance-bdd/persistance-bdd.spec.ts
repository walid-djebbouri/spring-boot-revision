import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersistanceBdd } from './persistance-bdd';

describe('PersistanceBdd', () => {
  let component: PersistanceBdd;
  let fixture: ComponentFixture<PersistanceBdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersistanceBdd],
    }).compileComponents();

    fixture = TestBed.createComponent(PersistanceBdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
