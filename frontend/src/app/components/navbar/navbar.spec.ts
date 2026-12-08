import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Navbar } from './navbar';

describe('Navbar', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('kijelentkezve a Belépés linket mutatja', async () => {
    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Belépés');
    expect(text).not.toContain('Kilépés');
  });

  it('belépve a nevet, a Kérelmeim linket és a Kilépés gombot mutatja', async () => {
    localStorage.setItem('shelter_token', 'tok');
    localStorage.setItem(
      'shelter_user',
      JSON.stringify({ id: 1, name: 'Teszt Elek', email: 't@e.hu', is_admin: false }),
    );

    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Teszt Elek');
    expect(text).toContain('Kérelmeim');
    expect(text).toContain('Kilépés');
  });
});