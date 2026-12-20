import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface OpeningHour {
  day: string;
  hours: string;
}

interface Faq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-contact',
  imports: [RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  // Cseréljétek a saját, valós adataitokra.
  protected readonly address = '1234 Mintaváros, Állat utca 12.';
  protected readonly phone = '+36 1 234 5678';
  protected readonly phoneLink = 'tel:+3612345678';
  protected readonly email = 'info@allatmenhely.example';
  protected readonly mapLink =
    'https://www.openstreetmap.org/search?query=' + encodeURIComponent('Mintaváros, Állat utca 12.');

  protected readonly hours: OpeningHour[] = [
    { day: 'Hétfő – péntek', hours: '9:00 – 17:00' },
    { day: 'Szombat', hours: '9:00 – 13:00' },
    { day: 'Vasárnap', hours: 'Zárva' },
  ];

  protected readonly faqs: Faq[] = [
    {
      question: 'Hogyan tudok örökbe fogadni?',
      answer:
        'Regisztrálj, válaszd ki az állatot, és add le a kérelmedet az állat oldalán. ' +
        'A menhely munkatársai felveszik veled a kapcsolatot.',
    },
    {
      question: 'Meg lehet látogatni az állatokat?',
      answer:
        'Igen, a nyitvatartási időben. Kérjük, érkezés előtt jelezd telefonon vagy e-mailben.',
    },
    {
      question: 'Mennyi idő alatt bírálják el a kérelmet?',
      answer:
        'A kérelem állapotát a Kérelmeim oldalon követheted, a visszajelzés általában néhány munkanap.',
    },
  ];
}