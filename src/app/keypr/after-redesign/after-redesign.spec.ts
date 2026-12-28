import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfterRedesign } from './after-redesign';

describe('AfterRedesign', () => {
  let component: AfterRedesign;
  let fixture: ComponentFixture<AfterRedesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterRedesign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfterRedesign);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
