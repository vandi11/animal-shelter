import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { Auth } from './auth';
import { authInterceptor } from './auth-interceptor';

describe('authInterceptor', () => {
  let client: HttpClient;
  let http: HttpTestingController;
  let auth: Auth;

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('shelter_token', 'tok123');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(Auth);
  });

  afterEach(() => http.verify());

  it('a saját API kéréseihez hozzáadja a tokent', () => {
    client.get(`${environment.apiUrl}/pets`).subscribe();

    const req = http.expectOne(`${environment.apiUrl}/pets`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer tok123');
    req.flush({});
  });

  it('idegen címre nem küldi el a tokent', () => {
    client.get('https://example.com/data').subscribe();

    const req = http.expectOne('https://example.com/data');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });

  it('401-es válasznál törli a munkamenetet', () => {
    client.get(`${environment.apiUrl}/user`).subscribe({ error: () => undefined });

    http
      .expectOne(`${environment.apiUrl}/user`)
      .flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(auth.isLoggedIn()).toBe(false);
  });
});