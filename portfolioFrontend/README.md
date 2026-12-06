# Portfolio (WPFW): ASP.NET Core API + React-frontend

Portfoliowebsite met een **React-app** (Vite) die projecten en blogposts toont en beheert via een **beveiligde ASP.NET Core Web API**. De gegevens staan in een SQL-database (PostgreSQL in Docker). Aanmelden gaat met **ASP.NET Core Identity** (cookie-authenticatie, rollen Gast / Editor / Admin).

- **Opdracht 3:** CRUD-API met EF Core
- **Opdracht 4:** Identity, autorisatie en xUnit-tests
- **Opdracht 5:** React-frontend gekoppeld aan de API

## Inhoud

1. [Technische stack](#technische-stack)
2. [Mapstructuur](#mapstructuur)
3. [Vereisten](#vereisten)
4. [Configuratie (geen geheimen in de repository)](#configuratie-geen-geheimen-in-de-repository)
5. [Database en testrollen beschikbaar maken](#database-en-testrollen-beschikbaar-maken)
6. [De applicatie starten](#de-applicatie-starten)
7. [Hoe frontend, API en database samenwerken](#hoe-frontend-api-en-database-samenwerken)
8. [Gebruikers, rollen en routes](#gebruikers-rollen-en-routes)
9. [Tests en build](#tests-en-build)
10. [Cookie- en CSRF-instellingen voor een latere deployment](#cookie--en-csrf-instellingen-voor-een-latere-deployment)

## Technische stack

| Onderdeel | Keuze |
|---|---|
| Frontend | React met Vite (JavaScript), React Router |
| Backend | ASP.NET Core Web API op .NET 10 (controllers, servicelaag, DTO's) |
| ORM | Entity Framework Core (code-first, migraties) |
| Database | PostgreSQL 16 in Docker (provider: Npgsql) |
| Authenticatie | ASP.NET Core Identity, authenticatiecookie |
| Autorisatie | Rollen `Gast`, `Editor`, `Admin` (`[Authorize(Roles = "Editor,Admin")]`) |
| Tests | xUnit, `WebApplicationFactory`, SQLite in-memory |
| API-documentatie | Swagger UI |

### Databasekeuze

Dit project gebruikt **PostgreSQL** als SQL-database. De opdracht noemt SQL Server. Omdat de API alleen via EF Core met de database praat, zit de keuze van de database in drie dingen: het pakket (`Npgsql.EntityFrameworkCore.PostgreSQL`), `UseNpgsql(...)` in `Program.cs` en de connection string. De rest van de code is hetzelfde voor elke SQL-database.

## Mapstructuur

```
backendMetASPenEFCORE/
├── compose.yaml                   # PostgreSQL-container (lokale ontwikkeling)
├── .env.example                   # voorbeeld van de variabelen voor Docker
├── portfolioBackend.sln
├── portfolioBackend/              # ASP.NET Core API
│   ├── controllers/               # AuthController, ProjectController, BlogPostController
│   ├── Services/  Interfaces/     # servicelaag
│   ├── DTOs/  models/  data/      # DTO's, modellen, ApplicationDbContext
│   ├── Migrations/                # EF Core-migraties (inclusief Identity)
│   └── Program.cs
├── portfolioBackend.Tests/        # xUnit-testproject
└── portfolioFrontend/             # React-app (Vite)
    ├── vite.config.js             # dev-server met proxy naar de API
    └── src/
        ├── api/                   # fetch-functies: http.js, auth.js, projects.js, blogpost.js
        ├── auth/AuthContext.jsx   # aanmeldstatus (wie is ingelogd, welke rol)
        ├── components/            # lijsten, details, formulieren, navigatie
        └── utils/                 # hulpfuncties
```

API-aanroepen staan bewust in aparte bestanden (`src/api/`), zodat de componenten overzichtelijk blijven.

## Vereisten

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (met npm)
- [Docker](https://www.docker.com/products/docker-desktop/) (voor de database)
- De EF Core CLI-tool: `dotnet tool install --global dotnet-ef`

## Configuratie (geen geheimen in de repository)

Wachtwoorden en connection strings staan **niet** in de repository, in de frontendcode of in browseropslag.

### 1. Database-gegevens voor Docker (`.env`)

Kopieer `.env.example` naar `.env` (staat in `.gitignore`) en vul eigen waarden in:

```
POSTGRES_USER=appuser
POSTGRES_PASSWORD=<kies-een-wachtwoord>
POSTGRES_DB=appdb
```

### 2. Connection string en testgebruikers (user-secrets)

Voer uit in de root van de repository (gebruik hetzelfde wachtwoord als in `.env`):

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=appdb;Username=appuser;Password=<hetzelfde-wachtwoord>" --project portfolioBackend

dotnet user-secrets set "Seed:EditorEmail" "editor@lokaal.nl" --project portfolioBackend
dotnet user-secrets set "Seed:EditorPassword" "<kies-een-wachtwoord>" --project portfolioBackend
dotnet user-secrets set "Seed:AdminEmail" "admin@lokaal.nl" --project portfolioBackend
dotnet user-secrets set "Seed:AdminPassword" "<kies-een-ander-wachtwoord>" --project portfolioBackend
```

Wachtwoorden hebben minimaal 8 tekens, met een hoofdletter, kleine letter, cijfer en speciaal teken.

## Database en testrollen beschikbaar maken

1. **Database starten** (vanuit de root van de repository):
   ```bash
   docker compose up -d
   ```
2. **Migraties toepassen.** Dit maakt de tabellen voor projecten, blogposts en Identity aan:
   ```bash
   dotnet ef database update --project portfolioBackend
   ```
3. **Rollen en testgebruikers.** Bij het opstarten van de API (`dotnet run`) worden de rollen `Gast`, `Editor` en `Admin` aangemaakt als ze nog niet bestaan. Alleen in de Development-omgeving worden ook een Editor en een Admin aangemaakt uit de `Seed:*`-user-secrets. De rollen bestaan dus pas nadat de API minimaal één keer is gestart.

Een gewone gebruiker (rol Gast) maak je aan met de registratiepagina van de website of met `POST /api/auth/register`.

### Een bestaande gebruiker een rol geven

Alternatief voor de seed: geef een geregistreerde gebruiker handmatig een rol.

```bash
docker exec -it postgres-db psql -U appuser -d appdb
```

```sql
INSERT INTO "AspNetUserRoles" ("UserId", "RoleId")
SELECT u."Id", r."Id"
FROM "AspNetUsers" u, "AspNetRoles" r
WHERE u."NormalizedEmail" = 'NAAM@VOORBEELD.NL' AND r."Name" = 'Editor';
```

Gebruik `'Admin'` voor de rol Admin. De gebruiker moet daarna **opnieuw inloggen**, omdat de rollen in de authenticatiecookie staan die bij het inloggen wordt uitgegeven.

## De applicatie starten

Je hebt twee terminals nodig, naast de draaiende database.

**Terminal 1: de API**

```bash
cd portfolioBackend
dotnet run
```

In de uitvoer staat op welke poort de API luistert (bijvoorbeeld `http://localhost:5205`). Deze staat ook in `portfolioBackend/Properties/launchSettings.json`. Swagger UI is in Development beschikbaar op `/swagger`.

**Terminal 2: de React-app**

```bash
cd portfolioFrontend
npm install        # alleen de eerste keer
npm run dev
```

Open daarna `http://localhost:5173` in je browser.

## Hoe frontend, API en database samenwerken

### De lokale koppeling: Vite-proxy

De browser praat alleen met de Vite-dev-server op `localhost:5173`. In `portfolioFrontend/vite.config.js` staat een proxy die alle verzoeken naar `/api` doorstuurt naar de API:

```js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5205', // de poort van je API
        changeOrigin: true,
      },
    },
  },
})
```

Voor de browser lijkt alles op één server (één *origin*). Daardoor:

- is CORS lokaal niet nodig,
- stuurt de browser de Identity-cookie automatisch mee bij elk `fetch`-verzoek,
- staat er nergens een token, sleutel of wachtwoord in de frontendcode of in `localStorage`.

Pas `target` aan als je API op een andere poort draait. Herstart `npm run dev` na elke wijziging in `vite.config.js`.

### Voorbeeld 1: één GET-verzoek (een project bekijken)

```
ProjectDetail (React-component)
  │  useEffect roept getProject(id) aan  (src/api/projects.js)
  ▼
fetch('/api/project/3')                    → browser, origin localhost:5173
  ▼
Vite-proxy                                 → stuurt door naar de API (localhost:5205)
  ▼
ASP.NET Core-pipeline
  ├─ UseAuthentication: leest de cookie, als die er is
  ├─ UseAuthorization:  GET heeft geen [Authorize], dus iedereen mag
  ▼
ProjectController.GetProject → ProjectService → ApplicationDbContext (EF Core)
  ▼
PostgreSQL: SELECT ... FROM "Projects" WHERE "Id" = 3
  ▼
JSON-antwoord terug → setProject(data) → JSX toont titel, beschrijving, ...
```

Bij een onbekend id geeft de API `404`; `getProject` geeft dan `null` terug en de pagina toont "Project niet gevonden". Als het id in de URL verandert, breekt de cleanup van de `useEffect` het vorige verzoek af (`AbortController`), zodat altijd het gekozen item zichtbaar is.

### Voorbeeld 2: één schrijfactie (een project wijzigen)

```
ProjectForm (submit) → updateProject(id, data)     (src/api/projects.js → src/api/http.js)
  ▼
fetch('/api/project/3', { method: 'PUT', body: JSON })   + Identity-cookie
  ▼
Vite-proxy → API
  ▼
UseAuthentication: Identity herkent de gebruiker aan de cookie
                   en bouwt een ClaimsPrincipal met e-mailadres en rollen
  ▼
UseAuthorization:  [Authorize(Roles = "Editor,Admin")] controleert de rol
                   geen cookie → 401, rol Gast → 403
  ▼
ProjectController.UpdateProject → ProjectService → EF Core
  ▼
PostgreSQL: UPDATE "Projects" SET ... WHERE "Id" = 3
  ▼
204 No Content → React navigeert naar de detailpagina → nieuwe GET toont de gewijzigde data
```

**Waar wat gebeurt:** *Identity herkent de gebruiker* in `UseAuthentication` (aan de hand van de cookie). *De API controleert de rol* in `UseAuthorization`, via `[Authorize(Roles = ...)]` op de controller-actie. De knoppen in React (`canEdit`) maken de interface duidelijker, maar de beveiliging zit in de API.

### Aanmeldstatus in React

- `POST /api/auth/login` zet de authenticatiecookie. `POST /api/auth/logout` verwijdert hem.
- Bij elke start van de app (en dus na een paginaverversing) roept `AuthContext` `GET /api/auth/me` aan. Dat geeft het e-mailadres en de rollen terug, of `401` als niemand is ingelogd.
- `canEdit` is waar voor de rollen Editor en Admin. Alleen dan toont de UI de knoppen voor toevoegen, wijzigen en verwijderen (met bevestiging).
- Foutmeldingen: `src/api/http.js` zet statuscodes om in een uitleg. Een `401` betekent "niet ingelogd", een `403` betekent "ingelogd, maar geen toestemming" en een `400` toont de validatiefouten van de API.

## Gebruikers, rollen en routes

### Rechten

| Situatie | Resultaat |
|---|---|
| `GET`-routes (projecten, blogposts) | iedereen |
| `POST`, `PUT`, `DELETE` zonder aanmelding | `401 Unauthorized` |
| `POST`, `PUT`, `DELETE` als Gast | `403 Forbidden` |
| `POST`, `PUT`, `DELETE` als Editor of Admin | toegestaan |

Een nieuw geregistreerd account krijgt altijd de rol Gast. Publieke registratie kent nooit Editor of Admin toe.

### API-routes

| Route | Toegang | Verwachte resultaten |
|---|---|---|
| `GET /api/project`, `GET /api/project/{id}` | iedereen | `200`; onbekend id: `404` |
| `POST /api/project` | Editor, Admin | `201`; `401`, `403`, ongeldige invoer: `400` |
| `PUT /api/project/{id}` | Editor, Admin | `204`; `401`, `403`, onbekend id: `404` |
| `DELETE /api/project/{id}` | Editor, Admin | `204`; `401`, `403`, onbekend id: `404` |
| `GET /api/blogpost`, `GET /api/blogpost/{id}` | iedereen | `200`; onbekend id: `404` |
| `POST /api/blogpost` | Editor, Admin | `201`; `401`, `403`, ongeldige invoer of datum in de toekomst: `400` |
| `PUT /api/blogpost/{id}` | Editor, Admin | `204`; `401`, `403`, onbekend id: `404` |
| `DELETE /api/blogpost/{id}` | Editor, Admin | `204`; `401`, `403`, onbekend id: `404` |
| `POST /api/auth/register` | iedereen | `200`; dubbel e-mailadres of zwak wachtwoord: `400` |
| `POST /api/auth/login` | iedereen | `200` + cookie; foute gegevens: `401` |
| `POST /api/auth/logout` | ingelogd | `200`; niet ingelogd: `401` |
| `GET /api/auth/me` | ingelogd | `200` met e-mailadres en rollen; niet ingelogd: `401` |

### Pagina's in de React-app

| Pad | Pagina | Toegang |
|---|---|---|
| `/projecten`, `/projecten/:id` | lijst en detail van projecten | iedereen |
| `/projecten/nieuw`, `/projecten/:id/bewerken` | formulier toevoegen en wijzigen | Editor, Admin |
| `/blog`, `/blog/:id` | lijst en detail van blogposts | iedereen |
| `/blog/nieuw`, `/blog/:id/bewerken` | formulier toevoegen en wijzigen | Editor, Admin |
| `/login`, `/registreren` | inloggen en registreren | iedereen |
| overige paden | "Pagina niet gevonden" | iedereen |

De beheerpagina's zijn ook via de adresbalk te openen. Een schrijfactie zonder de juiste rol wordt door de API geweigerd (`401` of `403`) en de UI toont dan een uitleg.

## Tests en build

### Backendtests

Het xUnit-testproject test de API **via HTTP** met `WebApplicationFactory` en de echte Identity-configuratie. De tests gebruiken een SQLite in-memory database en drie testgebruikers (Gast, Editor, Admin), dus ze zijn geïsoleerd van de PostgreSQL-database en je hebt Docker er niet voor nodig.

```bash
dotnet test
dotnet test --collect:"XPlat Code Coverage"     # met coverage-rapport
```

De tests dekken alle CRUD-routes voor projecten en blogposts, registratie en login, en de weigeringen met `401`, `403`, `400` en `404`. Voor `POST`, `PUT` en `DELETE` controleren ze ook wat er met de gegevens gebeurt.

**Uitvoer van `dotnet test`:**

```
<plak hier de uitvoer van dotnet test>
```

### Frontend-build

```bash
cd portfolioFrontend
npm run build
```

**Uitvoer van `npm run build`:**

```
<plak hier de uitvoer van npm run build>
```

## Cookie- en CSRF-instellingen voor een latere deployment

Lokaal werkt de cookie zonder extra instellingen, omdat de Vite-proxy frontend en API op één origin laat lijken. Bij een echte deployment moeten deze punten aandacht krijgen:

- **Cookie-instellingen.** De Identity-cookie is standaard `HttpOnly` (niet leesbaar voor JavaScript), met `SameSite=Lax`. Zet in productie `Secure` aan (alleen via HTTPS). Staan frontend en API op verschillende sites (bijvoorbeeld een frontend op github.io en een API op een eigen domein), dan wordt de cookie bij `SameSite=Lax` niet meegestuurd op cross-site `fetch`-verzoeken. Dan is `SameSite=None; Secure` nodig, of beter: plaats beide onder hetzelfde (sub)domein, of laat een reverse proxy beide aanbieden op één origin.
- **CORS.** Bij verschillende origins moet de API CORS expliciet toestaan voor de frontend-origin (niet `*`), met `AllowCredentials()`, en moet de frontend `fetch` aanroepen met `credentials: 'include'`.
- **CSRF.** Cookie-authenticatie is gevoelig voor CSRF: een andere website kan de browser een schrijfverzoek laten sturen waarbij de cookie vanzelf meegaat. De opties zijn `SameSite`-cookies (beperkt de kans), antiforgery-tokens van ASP.NET Core (`AddAntiforgery`) voor `POST`, `PUT` en `DELETE`, en het vereisen van een eigen header, die een andere site niet kan zetten zonder CORS-toestemming.
- **HTTPS en HSTS.** Gebruik HTTPS overal en activeer HSTS.
- **Geheimen.** Connection strings en wachtwoorden komen in omgevingsvariabelen of een secret store en nooit in de repository of de frontend.
- **Seed-gebruikers.** De seed van Editor en Admin draait alleen in Development. Maak productiebeheerders via een gecontroleerde procedure aan.
