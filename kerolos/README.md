# Kerolos – komplett hemsidepaket

Export av den publicerade versionen 21. Alla HTML-, CSS- och JavaScript-filer, bilder, typsnitt, ikoner, animationsbibliotek, källfiler och byggskript ingår.

## Starta lokalt

Du behöver Python 3. Öppna en terminal i den uppackade projektmappen:

```sh
python -m http.server 8080 --directory dist
```

Öppna http://localhost:8080 i din webbläsare. På vissa datorer heter kommandot `python3` i stället för `python`. Använd en lokal webbserver eftersom länkar och bilder utgår från webbplatsens rot; dubbelklicka inte bara på index.html.

Den färdigbyggda sajten i dist/ fungerar utan npm-installation.

## Ändra innehåll och design

- `content/sections/`: innehåll för startsida, bilder, paket, om fotografen och kontakt.
- `content/layout/`: gemensam sidfot och navigation.
- `content/dialogs/`: bildvisning, kalender och förfrågningsdialoger.
- `dist/studio.css`: senaste gemensamma designlagret. Övriga CSS-filer ingår också och laddas i ordningen i byggskriptet.
- `dist/*.js`: direkt redigerbar källkod för animationer, galleri, kalender, formulär och navigation.
- `dist/assets/`: bilder, typsnitt och Lucide-ikoner.
- `dist/vendor/`: de lokala GSAP- och Lenis-biblioteken.
- `effects/src/`: källkod för de separata materialeffekterna.
- `scripts/`: sidgenerator och kontroller.
- `docs/`: referenser, designbeslut och dokumentation.

Efter ändringar i content/:

```sh
python scripts/build-pages.py
python scripts/check-site.py
```

HTML-sidorna i dist/ genereras om. CSS och JavaScript i dist/ skrivs inte över.

## Bygga om materialeffekterna

Detta behövs bara om du ändrar effects/src/. Installera en aktuell Node.js LTS-version och kör:

```sh
cd effects
npm ci
npm run build
```

Låsta paketversioner finns i effects/package-lock.json. Den färdigbyggda effekten finns redan i dist/effects/.

## React-öar

Tre komponenter från inspirationsbiblioteket körs som React-öar i de statiska sidorna. Källan ligger i `effects/src/islands/` och byggs med samma `npm run build` i `effects/` som materialeffekterna. Byggsteget skriver `dist/effects/islands.js` och `dist/effects/islands.css`, där Tailwind bara täcker öarna och saknar grundstilar.

- **Så går det till** (Om-sidan): kort som skalas av när man scrollar. Anpassad från useLayouts `stack-scroll-reveal`. Korten läses från `<article data-stack-card>` i `content/sections/journey.html`, och bilden anges med `data-image`.
- **Album att bläddra i** (Bilder): en bokhylla med album som går att öppna och bläddra i. Anpassad från useLayouts `bookshelf`. Albumen skrivs som `<article data-book>` i `content/sections/albums.html`.
- **Lupp i bildvisningen**: förstorar fotot där muspekaren är. Anpassad från Magic UI `Lens`. Bara för mus.

Varje ö har en vanlig HTML-version som visas utan JavaScript. Den döljs visuellt först när ön har laddats, men skärmläsare kan fortfarande läsa den. Alla öar följer sajtens egen inställning för minskad rörelse. Licenserna (MIT) ligger i `effects/src/islands/LICENSE-*` och i `dist/effects/THIRD_PARTY_NOTICES.txt`.

## Funktionskontroller

Grundkontrollen kräver bara Python:

```sh
python scripts/check-site.py
```

De mer omfattande JavaScript-kontrollerna använder JSDOM som utvecklingsverktyg. Från projektets rot:

```sh
npm install
npm test
```

De kontrollerar beteende med simulerad geometri. Granska också utseende, scrollning och animationer i en riktig webbläsare.

Kamerarörelserna (fokusdrag, bländaröppning, pekarparallax) kontrolleras i en riktig webbläsare och kräver Playwright:

```sh
python -m http.server 8080 --directory dist &
node scripts/check-viewfinder.cjs
node scripts/check-cinema.cjs
```

## Publicera på eget webbhotell

Ladda upp innehållet i dist/ till webbplatsens rot, inklusive undermapparna. En vanlig statisk webbserver med index.html-stöd räcker. Behåll filernas och mapparnas namn.

Om du byter domän: ändra BASE i scripts/build-pages.py och generera om sidorna, så uppdateras canonical- och delningsadresser. `.openai/hosting.json` och `scripts/publish-source.py` hör till den befintliga Sites-publiceringen; de behövs inte på ett annat webbhotell.

## Formulär och exempelmaterial

Kontaktflödet skapar ett lokalt förfrågningsutkast som kan laddas ned. Det skickar ännu inte mejl och registrerar ingen bokning. För skarpa förfrågningar behöver du ansluta en server eller formulärtjänst och lägga in dina kontakt- och företagsuppgifter.

Fotografier, presentation och priser är exempel. Bildkällorna finns i dist/credits.html. Behåll tredjepartsnotiserna i dist/effects/, effects/SOURCE_NOTICES.txt och ikonlicensen. Kontrollera respektive biblioteks aktuella licensvillkor vid egen vidareanvändning.

## Exportens innehåll

Paketet innehåller projektfiler och färdigbyggd webbplats. Git-historik, node_modules, lokala cachefiler och autentiseringsuppgifter ingår inte. Beroenden installeras om från låsfilen vid behov.

Den tidigare tekniska projektbeskrivningen finns i docs/UTVECKLINGSHISTORIK.md. Den beskriver även äldre designiterationer; aktuell helhet beskrivs i docs/studio-redesign.md och docs/integrated-motion.md.
