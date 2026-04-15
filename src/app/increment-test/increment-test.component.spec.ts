import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncrementTestComponent } from './increment-test.component';

describe('IncrementTestComponent', () => {
  let component: IncrementTestComponent;
  let fixture: ComponentFixture<IncrementTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncrementTestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncrementTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
