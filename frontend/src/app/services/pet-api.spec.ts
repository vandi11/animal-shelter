import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { Pet } from '../models/pet';
import { PetApi } from './pet-api';

describe('PetApi', () => {
  let api: PetApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(PetApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('kicsomagolja a data kulcsot az állatlistából', () => {
    let result: Pet[] = [];
    api.getAll().subscribe((pets) => (result = pets));

    const req = http.expectOne(`${environment.apiUrl}/pets`);
    expect(req.request.method).toBe('GET');
    req.flush({ data: [{ id: 1, name: 'Bodri' }] });

    expect(result.length).toBe(1);
    expect(result[0].name).toBe('Bodri');
  });

  it('a szűrőket lekérdezési paraméterként küldi', () => {
    api.getAll({ species: 'dog', gender: 'male', adopted: false }).subscribe();

    const req = http.expectOne((r) => r.url === `${environment.apiUrl}/pets`);
    expect(req.request.params.get('species')).toBe('dog');
    expect(req.request.params.get('gender')).toBe('male');
    expect(req.request.params.get('adopted')).toBe('false');
    req.flush({ data: [] });
  });

  it('szűrő nélkül nem küld paramétert', () => {
    api.getAll().subscribe();

    const req = http.expectOne(`${environment.apiUrl}/pets`);
    expect(req.request.params.keys().length).toBe(0);
    req.flush({ data: [] });
  });

  it('egy állatot az azonosítója alapján kér le', () => {
    let result: Pet | null = null;
    api.getById(7).subscribe((pet) => (result = pet));

    http.expectOne(`${environment.apiUrl}/pets/7`).flush({ data: { id: 7, name: 'Cirmi' } });

    expect(result).not.toBeNull();
  });

  it('fotó nélkül nulla fotó-címet ad', () => {
    expect(api.photoUrl({ photo_path: null } as Pet)).toBeNull();
  });

  it('a fotó elérési útjából teljes címet készít', () => {
    expect(api.photoUrl({ photo_path: 'pets/a.jpg' } as Pet)).toBe(
      `${environment.storageUrl}/pets/a.jpg`,
    );
  });

  it('a teljes webcímet változatlanul hagyja', () => {
    expect(api.photoUrl({ photo_path: 'https://example.com/a.jpg' } as Pet)).toBe(
      'https://example.com/a.jpg',
    );
  });
});