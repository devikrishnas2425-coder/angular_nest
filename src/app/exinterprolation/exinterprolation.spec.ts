import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exinterprolation } from './exinterprolation';

describe('Exinterprolation', () => {
  let component: Exinterprolation;
  let fixture: ComponentFixture<Exinterprolation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exinterprolation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Exinterprolation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
