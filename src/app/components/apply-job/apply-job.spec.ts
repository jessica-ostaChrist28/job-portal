import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyJobComponent } from './apply-job';

describe('ApplyJobComponent', () => {
  let component: ApplyJobComponent;
  let fixture: ComponentFixture<ApplyJobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyJobComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplyJobComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
