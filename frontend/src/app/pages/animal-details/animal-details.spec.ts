import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { AnimalDetails } from './animal-details';

describe('AnimalDetails', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;

  const PET = {
    id: 5,
    name: 'Bodri',
    species: 'dog',
    gender: 'male',
    adopted: false,
    sterilized: true,
    description: 'Barátságos kutya.',
    color: 'barna',
    health_status: 'healthy',
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AnimalDetails],
      providers: [
        provideRouter([{ path: 'animals/:id', component: AnimalDetails }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  it('az útvonal azonosítója alapján kéri le az állatot', async () => {
    await harness.navigateByUrl('/animals/5');

    const req = http.expectOne(`${environment.apiUrl}/pets/5`);
    expect(req.request.method).toBe('GET');
    req.flush({ data: PET });
  });

  it('megjeleníti az állat adatait magyarul', async () => {
    await harness.navigateByUrl('/animals/5');
    http.expectOne(`${environment.apiUrl}/pets/5`).flush({ data: PET });
    harness.detectChanges();

    const text = (harness.routeNativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Bodri');
    expect(text).toContain('Kutya');
    expect(text).toContain('Egészséges');
    expect(text).toContain('Örökbe fogadom');
  });

  it('belépés nélkül figyelmeztet a bejelentkezésre', async () => {
    await harness.navigateByUrl('/animals/5');
    http.expectOne(`${environment.apiUrl}/pets/5`).flush({ data: PET });
    harness.detectChanges();

    expect((harness.routeNativeElement as HTMLElement).textContent).toContain(
      'be kell jelentkezned',
    );
  });

  it('már örökbe fogadott állatnál nem kínál kérelmet', async () => {
    await harness.navigateByUrl('/animals/5');
    http.expectOne(`${environment.apiUrl}/pets/5`).flush({ data: { ...PET, adopted: true } });
    harness.detectChanges();

    const text = (harness.routeNativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Már örökbe fogadták');
    expect(text).not.toContain('Örökbe fogadom');
  });

  it('nem létező állatnál hibaüzenetet mutat', async () => {
    await harness.navigateByUrl('/animals/5');
    http
      .expectOne(`${environment.apiUrl}/pets/5`)
      .flush({}, { status: 404, statusText: 'Not Found' });
    harness.detectChanges();

    expect((harness.routeNativeElement as HTMLElement).textContent).toContain(
      'Az állat nem található',
    );
  });
});