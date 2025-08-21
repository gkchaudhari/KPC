import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurSchool } from './our-school';

describe('OurSchool', () => {
  let component: OurSchool;
  let fixture: ComponentFixture<OurSchool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurSchool]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurSchool);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
