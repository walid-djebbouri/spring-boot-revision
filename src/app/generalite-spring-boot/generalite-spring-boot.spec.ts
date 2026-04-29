import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneraliteSpringBoot } from './generalite-spring-boot';

describe('GeneraliteSpringBoot', () => {
  let component: GeneraliteSpringBoot;
  let fixture: ComponentFixture<GeneraliteSpringBoot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneraliteSpringBoot],
    }).compileComponents();

    fixture = TestBed.createComponent(GeneraliteSpringBoot);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
