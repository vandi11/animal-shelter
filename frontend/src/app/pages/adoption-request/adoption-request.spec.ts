import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { AdoptionRequest } from './adoption-request';

describe('AdoptionRequest', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdoptionRequest],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('üres lista esetén tájékoztató szöveget mutat', async () => {
    const fixture = TestBed.createComponent(AdoptionRequest);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/my-adoption-requests`).flush({ data: [] });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Még nem adtál le kérelmet',
    );
  });

  it('a kérelem állapotát magyarul jeleníti meg', async () => {
    const fixture = TestBed.createComponent(AdoptionRequest);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/my-adoption-requests`).flush({
      data: [
        {
          id: 1,
          status: 'pending',
          pet: { id: 3, name: 'Bodri', species: 'dog' },
          created_at: '2026-12-01T10:00:00Z',
          updated_at: '2026-12-01T10:00:00Z',
        },
      ],
    });
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Bodri');
    expect(text).toContain('Függőben');
    expect(text).toContain('Visszavonás');
  });

  it('hiba esetén hibaüzenetet mutat', async () => {
    const fixture = TestBed.createComponent(AdoptionRequest);
    await fixture.whenStable();

    http
      .expectOne(`${environment.apiUrl}/my-adoption-requests`)
      .flush({}, { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'A kérelmek betöltése nem sikerült',
    );
  });
});