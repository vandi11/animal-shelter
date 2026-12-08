import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { Auth } from './auth';
import { adminGuard } from './admin-guard';

describe('adminGuard', () => {
  function run(loggedIn: boolean, admin: boolean) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: Auth, useValue: { isLoggedIn: () => loggedIn, isAdmin: () => admin } },
      ],
    });
    return TestBed.runInInjectionContext(() =>
      adminGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );
  }

  function path(result: unknown): string {
    return TestBed.inject(Router).serializeUrl(result as UrlTree);
  }

  it('az admint beengedi', () => {
    expect(run(true, true)).toBe(true);
  });

  it('a kijelentkezett felhasználót a belépéshez irányítja', () => {
    expect(path(run(false, false))).toBe('/login');
  });

  it('a sima felhasználót a kezdőlapra irányítja', () => {
    expect(path(run(true, false))).toBe('/');
  });
});