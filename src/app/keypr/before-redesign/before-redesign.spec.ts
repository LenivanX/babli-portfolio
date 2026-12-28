import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeforeRedesign } from './before-redesign';

describe('BeforeRedesign', () => {
  let component: BeforeRedesign;
  let fixture: ComponentFixture<BeforeRedesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeforeRedesign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeforeRedesign);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
