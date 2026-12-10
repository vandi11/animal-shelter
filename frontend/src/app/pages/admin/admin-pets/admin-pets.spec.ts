import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment';
import { AdminPets } from './admin-pets';

describe('AdminPets', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPets],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('listázza az állatokat magyar fajnévvel', async () => {
    const fixture = TestBed.createComponent(AdminPets);
    await fixture.whenStable();

    http.expectOne((r) => r.url === `${environment.apiUrl}/pets`).flush({
      data: [
        { id: 1, name: 'Bodri', species: 'dog', gender: 'male', adopted: false },
        { id: 2, name: 'Cirmi', species: 'cat', gender: 'female', adopted: true },
      ],
    });
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Bodri');
    expect(text).toContain('Kutya');
    expect(text).toContain('Cirmi');
    expect(text).toContain('Macska');
    expect(text).toContain('Örökbe fogadták');
  });

  it('üres lista esetén tájékoztat', async () => {
    const fixture = TestBed.createComponent(AdminPets);
    await fixture.whenStable();

    http.expectOne((r) => r.url === `${environment.apiUrl}/pets`).flush({ data: [] });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Még nincs állat felvéve',
    );
  });
});