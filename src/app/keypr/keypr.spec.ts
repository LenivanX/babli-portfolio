import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Keypr } from './keypr';

describe('Keypr', () => {
  let component: Keypr;
  let fixture: ComponentFixture<Keypr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Keypr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Keypr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
