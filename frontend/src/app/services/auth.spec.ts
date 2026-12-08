import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { Auth } from './auth';

const USER = { id: 1, name: 'Teszt Elek', email: 'teszt@example.com', is_admin: false };

describe('Auth', () => {
  let auth: Auth;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    auth = TestBed.inject(Auth);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function login(isAdmin = false): void {
    auth.login('teszt@example.com', 'Jelszo!123').subscribe();
    http
      .expectOne(`${environment.apiUrl}/login`)
      .flush({ data: { ...USER, is_admin: isAdmin }, token: 'abc' });
  }

  it('kezdetben kijelentkezett állapotban van', () => {
    expect(auth.isLoggedIn()).toBe(false);
    expect(auth.user()).toBeNull();
    expect(auth.isAdmin()).toBe(false);
  });

  it('belépéskor az e-mailt és a jelszót küldi', () => {
    auth.login('teszt@example.com', 'Jelszo!123').subscribe();

    const req = http.expectOne(`${environment.apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'teszt@example.com', password: 'Jelszo!123' });
    req.flush({ data: USER, token: 'abc' });
  });

  it('sikeres belépés után eltárolja a tokent és a felhasználót', () => {
    login();

    expect(auth.isLoggedIn()).toBe(true);
    expect(auth.token()).toBe('abc');
    expect(auth.user()?.name).toBe('Teszt Elek');
    expect(localStorage.getItem('shelter_token')).toBe('abc');
  });

  it('felismeri az admin felhasználót', () => {
    login(true);
    expect(auth.isAdmin()).toBe(true);
  });

  it('sikertelen belépés után kijelentkezett marad', () => {
    auth.login('teszt@example.com', 'rossz').subscribe({ error: () => undefined });

    http
      .expectOne(`${environment.apiUrl}/login`)
      .flush({ message: 'Helytelen email vagy jelszó.' }, { status: 401, statusText: 'Unauthorized' });

    expect(auth.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('shelter_token')).toBeNull();
  });

  it('kilépéskor törli a munkamenetet', () => {
    login();

    auth.logout().subscribe();
    http.expectOne(`${environment.apiUrl}/logout`).flush({ message: 'Sikeres kijelentkezés.' });

    expect(auth.isLoggedIn()).toBe(false);
    expect(auth.user()).toBeNull();
    expect(localStorage.getItem('shelter_token')).toBeNull();
  });
});