import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgNgContent } from './eg-ng-content';

describe('EgNgContent', () => {
  let component: EgNgContent;
  let fixture: ComponentFixture<EgNgContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EgNgContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgNgContent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
