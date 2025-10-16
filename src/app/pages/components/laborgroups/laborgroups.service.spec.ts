import { TestBed } from '@angular/core/testing';

import { LaborgroupsService } from './laborgroups.service';

describe('LaborgroupsService', () => {
  let service: LaborgroupsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LaborgroupsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
