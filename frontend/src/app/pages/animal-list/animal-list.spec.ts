import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnimalList } from './animal-list';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PetApi } from '../../services/pet-api';

describe('AnimalList', () => {
  let component: AnimalList;
  let fixture: ComponentFixture<AnimalList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimalList],
      providers: [
        provideRouter([]),
        { provide: PetApi, useValue: { getAll: () => of([]) } },
],
    }).compileComponents();

    fixture = TestBed.createComponent(AnimalList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
