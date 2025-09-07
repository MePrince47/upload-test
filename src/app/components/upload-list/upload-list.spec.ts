import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { UploadListComponent } from './upload-list';;
import { of } from 'rxjs';
import { UploadService, UploadData  } from '../../services/upload';

describe('UploadListComponent', () => {
  let component: UploadListComponent;
  let fixture: ComponentFixture<UploadListComponent>;
  let mockService: jasmine.SpyObj<UploadService>;

  const dummyUploads: UploadData[] = [
    { source: 'Test1', dateHeure: '01.01.2025', tailleKo: 100, typeDonnees: 'NDVI', typeChargement: 'Manuel', annotation: 'Test', statut: '✅ OK', auteur: 'a@test.com', action: '✎' },
    { source: 'Test2', dateHeure: '02.01.2025', tailleKo: 200, typeDonnees: 'NDWI', typeChargement: 'Automatique', annotation: 'Test2', statut: '❌ ERREUR', auteur: 'b@test.com', action: '✎' }
  ];

  beforeEach(waitForAsync(() => {
    mockService = jasmine.createSpyObj('UploadService', ['getUploads']);
    mockService.getUploads.and.returnValue(of(dummyUploads));

    TestBed.configureTestingModule({
      imports: [UploadListComponent],
      providers: [
        { provide: UploadService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UploadListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // lance ngOnInit
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load uploads', (done) => {
    component.uploads$.subscribe(data => {
      expect(data.length).toBe(2);
      expect(data[0].source).toBe('Test1');
      expect(data[1].source).toBe('Test2');
      done();
    });
  });

});
