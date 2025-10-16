import { TestBed } from '@angular/core/testing';

import { LaborgroupmasterService } from './laborgroupmaster.service';

describe('LaborgroupmasterService', () => {
  let service: LaborgroupmasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LaborgroupmasterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
