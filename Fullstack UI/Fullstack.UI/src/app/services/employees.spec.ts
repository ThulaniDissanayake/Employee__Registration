import { TestBed } from '@angular/core/testing';

import { Eployees } from './employees';

describe('Eployees', () => {
  let service: Eployees;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Eployees);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
