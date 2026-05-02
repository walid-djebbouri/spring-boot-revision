import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JPAEntities } from './jpa-entities';

describe('JPAEntities', () => {
  let component: JPAEntities;
  let fixture: ComponentFixture<JPAEntities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JPAEntities],
    }).compileComponents();

    fixture = TestBed.createComponent(JPAEntities);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
