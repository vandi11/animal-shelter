# Animal Shelter

Az Animal Shelter egy állatmenhelyi webalkalmazás. A látogatók böngészhetik az állatokat, a regisztrált felhasználók örökbefogadási kérelmet adhatnak le, az adminisztrátorok pedig kezelhetik az állatok adatlapjait és a beérkezett kérelmeket.

A felület Angular 22, TypeScript és Bootstrap, a REST API Laravel 13 és Laravel Sanctum alapú. A helyi telepítés SQLite-adatbázist használ.

## Előfeltételek

- Git
- PHP 8.4.1 vagy frissebb kompatibilis verzió, engedélyezett `pdo_sqlite` és `sqlite3` bővítményekkel
- Composer 2
- Node.js 24.15 vagy újabb 24-es verzió és npm 11. Az Angular CLI-t a projekt függőségei telepítik.

## Telepítés és indítás Windows PowerShellben

### 1. Backend

Friss klónozás után a projekt gyökeréből:

```powershell
git clone https://github.com/vandi11/animal-shelter.git
cd animal-shelter
cd backend
composer install
Copy-Item .env.example .env
php artisan key:generate
if (!(Test-Path database/database.sqlite)) {
    New-Item -ItemType File database/database.sqlite | Out-Null
}
php artisan migrate --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

A REST API alapcíme `http://127.0.0.1:8000/api`. A migráció és az adatfeltöltés a friss helyi adatbázist készíti elő. Ha a projektet már beállítottad, a backend indításához futtasd újra az utolsó parancsot.

### 2. Frontend

A Laravel szerver maradjon futva. Egy második terminálban, a projekt gyökeréből:

```powershell
cd frontend
npm ci
npm start
```

Nyisd meg a [http://localhost:4200](http://localhost:4200) címet. Ha másik porton indítod a backendet, a frontend API- és tárhelycímeit a `frontend/src/environments/environment.ts` fájlban igazítsd hozzá.

## Helyi demófiókok

A következő fiókokat az adatfeltöltő hozza létre a bemutatóhoz.

| Szerepkör | E-mail-cím | Jelszó |
| --- | --- | --- |
| Felhasználó | `test@example.com` | `Password!123` |
| Adminisztrátor | `admin@example.com` | `Password!123` |

## Használat

1. Az **Állatok** oldalon böngészd a listát, majd nyisd meg az egyik állat adatlapját.
2. A **Belépés** oldalon jelentkezz be felhasználóként, vagy hozz létre fiókot. Egy örökbe fogadható állat adatlapjáról adj le kérelmet. A **Saját kérelmek** oldalon ellenőrizheted az állapotát, és visszavonhatod a függőben lévő kérelmedet.
3. Adminisztrátorként az `/admin/pets` oldalon kezelheted az állatok adatlapjait. Az `/admin/requests` oldalon jóváhagyhatod vagy elutasíthatod a kérelmeket.

## Tesztelés

A projekt gyökeréből indíthatod a frontend teszteket:

```powershell
cd frontend
npm test -- --no-watch
```

A Vitest-tesztek egyebek mellett az állatlistázást, az örökbefogadási kérelmek megjelenítését és kezelését, valamint a hitelesítéshez kapcsolódó szolgáltatásokat ellenőrzik. A teszteredmény rögzítéséhez a futás végén a `Test Files` és `Tests` összesítő sorokat mentsd el.

## További dokumentáció

- [REST API dokumentáció](backend/API_DOCUMENTATION.md)
- [Adatbázisterv](backend/docs/animal_shelter_mvp_db_plan.png)
