import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeCardComponent } from './employe-card.component';

describe('EmployeCardComponent', () => {
  let component: EmployeCardComponent;
  let fixture: ComponentFixture<EmployeCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmployeCardComponent]
    });
    fixture = TestBed.createComponent(EmployeCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
