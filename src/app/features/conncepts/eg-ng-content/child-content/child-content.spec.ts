import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildContent } from './child-content';

describe('ChildContent', () => {
  let component: ChildContent;
  let fixture: ComponentFixture<ChildContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChildContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildContent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
