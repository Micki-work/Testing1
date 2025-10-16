import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaborgroupsComponent } from './laborgroups.component';

describe('LaborgroupsComponent', () => {
  let component: LaborgroupsComponent;
  let fixture: ComponentFixture<LaborgroupsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaborgroupsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LaborgroupsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
