import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment';
import { AdminRequests } from './admin-requests';


const REQUESTS = [
  {
    id: 1,
    status: 'pending',
    pet: { id: 3, name: 'Bodri', species: 'dog' },
    user: { id: 9, name: 'Teszt Elek', email: 'teszt@example.com' },
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 2,
    status: 'approved',
    pet: { id: 4, name: 'Cirmi', species: 'cat' },
    user: { id: 10, name: 'Kovács Anna', email: 'anna@example.com' },
    created_at: '2026-12-02T10:00:00Z',
    updated_at: '2026-12-02T10:00:00Z',
  },
];

describe('AdminRequests', () => {
  let http: HttpTestingController;
  const originalConfirm = window.confirm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminRequests],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    window.confirm = originalConfirm;
    http.verify();
  });

  function buttonByText(root: HTMLElement, text: string): HTMLButtonElement | undefined {
    return Array.from(root.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === text,
    );
  }

  it('alapból csak a függő kérelmeket mutatja', async () => {
    const fixture = TestBed.createComponent(AdminRequests);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: REQUESTS });
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Bodri');
    expect(text).toContain('teszt@example.com');
    expect(text).toContain('Függőben');
    expect(text).not.toContain('Cirmi');
  });

  it('üres találati listánál tájékoztat', async () => {
    const fixture = TestBed.createComponent(AdminRequests);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: [] });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Nincs a szűrőnek megfelelő kérelem',
    );
  });

  it('jóváhagyáskor a státuszt a szervernek küldi, majd újratölt', async () => {
    window.confirm = () => true;
    const fixture = TestBed.createComponent(AdminRequests);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: REQUESTS });
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    buttonByText(el, 'Jóváhagyás')!.click();

    const patch = http.expectOne(`${environment.apiUrl}/adoption-requests/1`);
    expect(patch.request.method).toBe('PATCH');
    expect(patch.request.body).toEqual({ status: 'approved' });
    patch.flush({ data: { ...REQUESTS[0], status: 'approved' } });

    // a lista frissítése: új lekérés
    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: [] });
  });

  it('a megerősítés elutasítása esetén nem küld kérést', async () => {
    window.confirm = () => false;
    const fixture = TestBed.createComponent(AdminRequests);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: REQUESTS });
    await fixture.whenStable();

    buttonByText(fixture.nativeElement as HTMLElement, 'Jóváhagyás')!.click();

    http.expectNone(`${environment.apiUrl}/adoption-requests/1`);
  });

  it('elutasításkor nem kér megerősítést, és rejected státuszt küld', async () => {
    const fixture = TestBed.createComponent(AdminRequests);
    await fixture.whenStable();

    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: REQUESTS });
    await fixture.whenStable();

    buttonByText(fixture.nativeElement as HTMLElement, 'Elutasítás')!.click();

    const patch = http.expectOne(`${environment.apiUrl}/adoption-requests/1`);
    expect(patch.request.body).toEqual({ status: 'rejected' });
    patch.flush({ data: { ...REQUESTS[0], status: 'rejected' } });
    http.expectOne(`${environment.apiUrl}/adoption-requests`).flush({ data: [] });
  });
});