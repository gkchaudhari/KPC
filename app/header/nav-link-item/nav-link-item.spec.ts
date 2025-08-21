import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavLinkItem } from './nav-link-item';

describe('NavLinkItem', () => {
  let component: NavLinkItem;
  let fixture: ComponentFixture<NavLinkItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavLinkItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavLinkItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
