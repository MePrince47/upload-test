import { TestBed } from '@angular/core/testing';
import { UploadService } from './upload';

describe('UploadService', () => {
  let service: UploadService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UploadService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return uploads after delay', (done) => {
    service.getUploads().subscribe((data: string | any[]) => {
      expect(data.length).toBeGreaterThan(0);
      done();
    });
  });
});
