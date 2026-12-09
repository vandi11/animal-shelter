import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('megjeleníti a címet és az állatokra mutató gombot', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Találd meg új családtagodat');
    expect(text).toContain('Állatok megtekintése');
  });
});