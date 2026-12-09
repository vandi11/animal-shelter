import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../environments/environment';
import { AdminPetForm } from './admin-pet-form';

describe('AdminPetForm', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPetForm],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('azonosító nélkül új állat űrlapot mutat', async () => {
    const fixture = TestBed.createComponent(AdminPetForm);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Új állat');
  });

  it('üres névvel nem küldi el az űrlapot', async () => {
    const fixture = TestBed.createComponent(AdminPetForm);
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    http.expectNone(`${environment.apiUrl}/pets`);
    expect(el.querySelector('#name')!.classList).toContain('is-invalid');
  });
});