import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaborgroupmasterComponent } from './laborgroupmaster.component';

describe('LaborgroupmasterComponent', () => {
  let component: LaborgroupmasterComponent;
  let fixture: ComponentFixture<LaborgroupmasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaborgroupmasterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LaborgroupmasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
