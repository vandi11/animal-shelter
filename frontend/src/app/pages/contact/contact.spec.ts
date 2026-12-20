import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Contact } from './contact';

describe('Contact', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('megjeleníti az elérhetőségeket és a nyitvatartást', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Kapcsolat');
    expect(text).toContain('Telefon');
    expect(text).toContain('E-mail');
    expect(text).toContain('Nyitvatartás');
  });

  it('a telefonszámot és az e-mail címet kattintható hivatkozásként adja meg', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('a[href^="tel:"]')).not.toBeNull();
    expect(el.querySelector('a[href^="mailto:"]')).not.toBeNull();
  });

  it('listázza a gyakori kérdéseket', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('details').length).toBe(3);
  });
});