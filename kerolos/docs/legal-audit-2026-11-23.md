# Kerolos: granskning av 20 juridiska och tillgänglighetsrelaterade punkter

Granskad 23 november 2026. Webbplats: https://kerolos-fotografi.samuel-96.chatgpt.site/

**Slutsats:** den privata förhandsversionen har fått separata informationssidor och tydligare hantering av lokala utkast. Den är **inte färdig för kommersiell försäljning eller mottagning av kundförfrågningar**. Företagsidentitet, driftens personuppgiftsbehandling, bildrättigheter och verkliga avtalsvillkor återstår att fastställa.

Underlaget är webbplatsens egen HTML, CSS och JavaScript samt myndighetskällorna nedan. Formuläret skapar en lokal fil; ingen bokning, betalning eller överföring till fotografen sker. Plattformens privata inloggning och drift är en separat behandling som inte kan bedömas enbart från dessa filer. Resultaten gäller den uppdaterade koden, inte ett certifikat för hela tjänsten.

**PASS** betyder att kontrollen passerar inom angiven omfattning. **FAIL** är en verifierad brist i förhållande till kommersiell användning. **NEEDS FIX** betyder att information, åtgärder eller verifiering återstår. När ett rättsligt krav beror på ett framtida försäljningsflöde anges det uttryckligen. Denna tekniska riskgranskning ersätter inte en juridisk bedömning av företagets faktiska avtal och verksamhet.

## Resultat och exakta ändringar

| # | Kontroll | Status och konkret iakttagelse | Exakt text eller kod / återstående åtgärd |
|---|---|---|---|
| 1 | Integritetspolicy | **NEEDS FIX.** `/integritet/` beskriver nu lokala utkast korrekt. Personuppgiftsansvarig, driftleverantörernas roller, lagring, mottagare och överföringar är ännu inte fastställda. | Nuvarande text: ”Det ni skriver i formuläret skickas inte till Kerolos, någon e-posttjänst eller en bokningsserver.” Komplettera med **mall A** efter att uppgifterna verifierats; publicera inte mallens platshållare som färdig policy. |
| 2 | Allmänna villkor | **NEEDS FIX inför försäljning.** `/villkor/` förklarar konceptet men är inget fullständigt bokningsavtal. Leverans, ansvar, pris, betalning och avbokning kan inte uppfinnas. | Behåll: ”Det skickar ingen förfrågan, tar ingen betalning och reserverar inget datum.” Använd **mall B** när verkligt bokningsflöde och villkor har beslutats. |
| 3 | Cookiepolicy | **NEEDS FIX.** `/kakor/` namnger kodens två lagringsnycklar, funktion och livslängd. Plattformens kakor och åtkomst till enheten har inte inventerats. | Behåll lagringstabellen i `content/sections/cookies.html`. Lägg till **tabell C** med observerade namn, leverantörer, ändamål och livslängder. En generell text om ”nödvändiga kakor” räcker inte som inventering. |
| 4 | Samtycke till kakor | **NEEDS FIX: driftmiljön är inte verifierad.** Den egna koden har ingen valfri spårning. Utkastets sparande kräver ett aktivt val. En cookie-banner behövs inte automatiskt bara för att sidan finns. | Behåll den omarkerade kontrollen `<input type="checkbox" id="remember-draft">` med etiketten ”Spara utkastet i den här fliken”. Följ **C** för framtida valfria verktyg. Kontrollera även plattformens beteende före val, efter nej och efter återkallelse. |
| 5 | Återbetalning och ångerrätt | **NEEDS FIX inför verkliga avtal.** Nu tas ingen betalning. En bröllopsfotografering på ett visst datum får inte automatiskt beskrivas som undantagen från ångerrätt. | Nu: ”Det finns ingen avgift eller betalning att återbetala i den här förhandsversionen.” **Mall D** ger villkorad text för distansavtal. Avbokningsavgifter och förskott måste prövas separat. |
| 6 | Samtycke i formulär | **PASS för det lokala utkastet.** Ingen vilseledande obligatorisk GDPR-ruta har lagts till. Samtycke är inte alltid rätt rättslig grund för att svara på en avtalsförfrågan. | Nu: ”Uppgifterna skickas inte till Kerolos. Så hanteras utkastet.” Vid verklig insamling: **mall E**. Marknadsföring ska inte döljas i ett godkännande av kontaktvillkor. |
| 7 | Bara nödvändiga uppgifter | **PASS för nuvarande funktion.** Namn och e-post har gjorts valfria; datum, plats och fritext är också valfria. Ingen hemadress, telefon, personnummer eller bilaga efterfrågas. | Implementerat: `<input id="email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="180">` utan `required`. Fritext: ”Berätta gärna om fotograferingen. Undvik känsliga personuppgifter.” |
| 8 | Analys och spårning | **NEEDS FIX för hela publicerade miljön; koden passerar.** Inga analysanrop, annonspixlar eller analys-SDK:er hittades i sidans egen implementation. Detta visar inte vad plattformen loggar eller injicerar. | Korrekt formulering är: ”Webbplatsens egen kod innehåller inga analysverktyg, annonspixlar eller inbäddade sociala flöden.” Behåll inga externa analys-snippets. Verifiera nätverk, lagring och leverantörsavtal enligt **C och H**. |
| 9 | Tredjepartsinbäddningar | **PASS i sidans kod.** Inga YouTube-, kart-, Instagram- eller andra iframe-inbäddningar. Bilder, typsnitt och animationsfiler levereras från samma webbplats. Vanliga källänkar laddar inte målsidan innan klick. | Behåll lokala resurser, exempelvis `<img src="/assets/hero.jpg" …>` och `<link rel="stylesheet" href="/assets/fonts.css">`. Om externa inbäddningar införs, lägg dem bakom relevant aktivt val och redovisa databehandlingen innan laddning. |
| 10 | Tillgänglighet | **NEEDS FIX.** Landmärken, huvudrubrik per sida, fokus, dialoger, rörelsepaus och reducerad rörelse finns. Automatiska funktionstester är godkända, men faktisk rendering, skärmläsare, zoom och pekmål har inte verifierats. | Behåll hopplänken `<a class="skip-link" href="#innehall">Hoppa till innehållet</a>` och rörelsekontrollen. Genomför **F**. Tillgänglighetslagens tillämpning och eventuellt undantag för mikroföretag behöver bedömas utifrån verklig verksamhet. |
| 11 | Alternativtexter | **PASS i källkoden.** Alla HTML-bilder har `alt`; innehållsbilder har motivbeskrivningar och ljusboxen får text från bildmetadata. Ingen sökordsfyllnad behövs. | Behåll beskrivande text, exempelvis `alt="Brudparets händer som möts"` för motsvarande motiv. Vid bildbyte: byt både bild och alternativtext; använd `alt=""` för rent dekorativa dubbletter. Att attributet finns ersätter inte kontroll av att beskrivningen matchar det slutliga fotografiet. |
| 12 | Färgkontrast | **NEEDS FIX för hela sidan.** De platta textpaletterna klarar WCAG AA för normal text i beräkningen nedan. Kontrast över fotografier, glas, animerade ytor, alla fokuslägen och konturgränser är inte renderingsverifierad. | Behåll `--paper:#faf8f2; --ink:#282720; --muted:#62645c; --wine:#24584e;`. Vid problem med text över fotografi, använd den täckande bakgrunden i **F** och kontrollera igen i samtliga lägen. |
| 13 | Tangentbordsvänliga formulär | **PASS i beteendetester, med manuell begränsning.** Namngivna kontroller, native radiofält, steg bakåt, kalenderns piltangenter/Home/End och Escape/fokusåtergång stöds. Inga svar raderas när besökaren går tillbaka. | Ny förstärkning: `.page-kontakt .field input:focus-visible{outline:2px solid var(--wine);outline-offset:3px}`. Motsvarande regel finns för select och textarea. Manuell kontroll av faktisk tabbordning och skärmläsare återstår under **F**. |
| 14 | Tydliga knappar | **PASS.** Åtgärderna beskriver vad som händer; en lokal fil framställs inte som skickad förfrågan eller reserverat datum. | Behåll ”Granska utkastet”, ”Ladda ned utkastet”, ”Rensa utkastet” och ”Välj Berättelsen till utkastet”. Bekräftelse: ”Nedladdningen har startat. Utkastet har inte skickats till Kerolos.” |
| 15 | Fabricerade omdömen | **PASS.** Inga kundcitat, betyg, kundlogotyper eller rekommendationer som utger sig för att vara verifierade finns i konceptet. | Ingen ersättning behövs. Lägg bara till verkliga omdömen med tillstånd och korrekt sammanhang; skapa inte påhittade namn eller stjärnbetyg för utfyllnad. |
| 16 | Obestyrkta påståenden | **PASS inom tydligt märkt koncept.** Exempelpriser och exempelbilder är märkta. Ingen påhittad ”mest populär”, tillgänglighet, kundmängd eller besparing har lagts till. Biografi och leveranslöften behöver godkännas före kommersiell användning. | Behåll ”Exempelpris inklusive moms” intill beloppen och ”Bilderna är referensbilder, inte en verifierad portfolio fotograferad av Kerolos.” Före lansering ersätt endast med verifierade fotografier, priser och fakta. |
| 17 | Företagsuppgifter | **FAIL för kommersiell användning.** Varumärket Kerolos identifierar inte i sig avtalspart/personuppgiftsansvarig. Fullständigt företagsnamn, organisationsnummer, postadress och kontaktväg saknas. | Fyll i och placera **block G** på kontakt- och villkorssidorna. Uppgifterna har efterfrågats; inga påhittade adresser eller e-postadresser har publicerats. |
| 18 | Upphovsrätt och personbilder | **NEEDS FIX.** Bildkällor och Unsplash-licens är angivna, men någon dokumenterad kontroll av modellmedgivanden/reklamrätt för igenkännbara personer finns inte. En bildbankslicens eller källhänvisning löser inte automatiskt detta. | Behåll exempelbildsmärkningen under privat granskning. Före kommersiell publicering: dokumentera **G:s rättighetsregister** eller ersätt berörda bilder med godkända egna/licensierade bilder. En friskrivning är ingen ersättning för rättigheter. |
| 19 | Svenska och EU-regler | **NEEDS FIX inför lansering.** GDPR och svensk tillämpning av ePrivacy/LEK är relevanta för faktisk behandling och enhetsåtkomst. Distansavtals-, marknadsförings-, prisinformations- och tillgänglighetsregler beror på erbjudande och verksamhet. | Följ **A–H**. Om ett avtal med ångerrätt ingås på webbplatsen krävs sedan 19 juni 2026 också en fungerande ångerfunktion. Nuvarande lokala utkast ingår inget avtal; en dekorativ ”ångra”-knapp skulle inte uppfylla kravet. |
| 20 | Övriga risker | **NEEDS FIX.** Biträdesavtal, leverantörers roller/länder, retention, serverhuvuden och driftens säkerhet är inte verifierade. Någon backend för kunddata finns inte och har därför inte säkerhetstestats. | Nuvarande implementation har ingen insamlingsendpoint och sidan behåller privat åtkomst. Före anslutning av formuläret: genomför **H**, inför verklig servervalidering och gallring samt testa felhantering och behörigheter. |

## A. Integritetstext för verkliga förfrågningar – fyll i före användning

Denna mall är **inte publicerad som färdig policy**. Varje hakparentes kräver en faktisk uppgift eller ett dokumenterat beslut. Drift och andra ändamål måste redovisas separat även om formuläret förblir lokalt.

> **Vem ansvarar för uppgifterna?**
> [FULLSTÄNDIGT FÖRETAGSNAMN], organisationsnummer [ORGNR], [POSTADRESS], är personuppgiftsansvarig för behandlingen som beskrivs här. Kontakta oss på [KONTAKTMEJL]. [DATASKYDDSOMBUD OCH KONTAKT, ENDAST OM ETT SÅDANT FINNS.]
>
> **När ni skickar en förfrågan**
> Vi använder er kontaktuppgift och den information om fotograferingen ni väljer att lämna för att svara, diskutera upplägg och förbereda en eventuell bokning. När behandlingen är nödvändig för åtgärder ni ber oss vidta inför ett avtal använder vi artikel 6.1 b GDPR. Lämna inte känsliga personuppgifter eller onödiga uppgifter om gäster och andra personer.
>
> För att kunna svara behöver vi [EN NÖDVÄNDIG KONTAKTVÄG]. Övriga planeringsuppgifter är frivilliga; lämna dem tomma om ni inte har bestämt er. Om ingen kontaktväg lämnas kan vi inte återkomma till er.
>
> **Lagring och mottagare**
> Förfrågningar utan bokning sparas i [FAKTISK TID/OBJEKTIVA KRITERIER OCH STARTPUNKT]. Vid bokning gäller [SEPARATA TIDER OCH ÄNDAMÅL FÖR AVTAL, BILDER OCH BOKFÖRING]. Uppgifter hanteras av [MOTTAGARE/BITRÄDEN OCH FUNKTIONER]. [ANGE OM ÖVERFÖRING UTANFÖR EU/EES SKER, LAND, RELEVANT ÖVERFÖRINGSSTÖD OCH HUR INFORMATION OM SKYDDET KAN FÅS.]
>
> **Webbplatsens drift**
> [FAKTISKA TEKNISKA UPPGIFTER] behandlas för [DRIFT-/SÄKERHETSÄNDAMÅL] med [BEDÖMD RÄTTSLIG GRUND]. De sparas [VERIFIERAD TID]. [OM BERÄTTIGAT INTRESSE ANVÄNDS: ANGE INTRESSET.] Läs även informationen om kakor och lokal lagring.
>
> **Era rättigheter**
> Ni kan kontakta oss för tillgång, rättelse, radering eller begränsning. Ni kan ha rätt att invända och att få ut uppgifter i ett överförbart format, beroende på behandlingen och dess rättsliga grund. Om en behandling grundas på samtycke kan ni återkalla det utan att det påverkar lagligheten före återkallelsen. Ni har rätt att lämna klagomål till Integritetsskyddsmyndigheten, imy.se.
>
> [BESKRIV AUTOMATISERAT BESLUTSFATTANDE/PROFILERING OM DET FAKTISKT FÖREKOMMER; ANNARS ANGE ATT DET INTE ANVÄNDS FÖR FÖRFRÅGNINGARNA.]

Välj inte en lagringstid enbart för att mallen behöver ett värde. Fastställ faktisk gallringsrutin och kontrollera att e-post, backup och leverantörer följer den. Separat marknadsföring av brudparens bilder behöver egen rättighets- och dataskyddsbedömning.

## B. Avtalstext som behöver verksamhetens beslut

Följande förslag förutsätter att en förfrågan följs av en individuell offert som kunden accepterar:

> En intresseanmälan är inte en bokning. Ni får en skriftlig offert med datum, fotograferingens omfattning, leverans, totalpris inklusive moms, eventuella resekostnader och betalningsvillkor. Bokningen blir bindande när ni uttryckligen accepterar offerten enligt dess villkor.
>
> Avtalspart: [FÖRETAG, ORGNR, ADRESS, MEJL OCH TELEFON].
>
> Fotograferingen omfattar [TIMMAR OCH TJÄNSTER]. Ni får [FORMAT OCH OMFATTNING] senast [TID ELLER TYDLIGA KRITERIER]. Er användningsrätt till bilderna är [BEKRÄFTAD LICENS]. Fotografens användning i portfolio eller reklam regleras separat.
>
> Betalning: [BELOPP OCH FÖRFALLODAGAR]. Ombokning och avbokning: [SKÄLIGA, GRANSKADE VILLKOR]. Dessa villkor begränsar inte lagstadgad ångerrätt. Vid fel eller utebliven leverans, kontakta [MEJL] så att vi kan hantera reklamationen. [FAKTISKA RUTINER FÖR SJUKDOM, ERSÄTTARE, INSTÄLLT UPPDRAG OCH ÅTERBETALNING.]

Lägg inte in obegränsade friskrivningar eller ”alla förskott är alltid förverkade”. Bedöm inte heller automatiskt ett fotograferingsuppdrag som omfattat av konsumenttjänstlagens hela regelverk; lagens tillämpningsområde är begränsat. Kontrollera den faktiska tjänsten och avtalsformen.

## C. Kakor, samtycke och verifiering

Tabell att komplettera med verkliga observationer, inte antaganden:

| Namn/teknik | Leverantör och domän | Exakt ändamål | Livslängd | Nödvändig eller frivillig | Hur valet återkallas |
|---|---|---|---|---|---|
| `kerolos-reduced-motion` / localStorage | Egen kod, webbplatsens domän | Besökarens val av minskad rörelse | Till ändring eller rensning | Inställning uttryckligen vald av besökaren | Sidfoten ändrar valet; rensa webbplatsdata för att ta bort nyckeln |
| `kerolos-inquiry-draft-v1` / sessionStorage | Egen kod, webbplatsens domän | Valfritt bevarande av utkast mellan sidbesök | Fliksession; webbläsarens sessionsåterställning kan bevara den | Sparas först efter besökarens aktiva val | Avmarkera sparandet eller välj Rensa utkastet |
| [OBSERVERAT NAMN] | [VERIFIERAD LEVERANTÖR/DOMÄN] | [ÄNDAMÅL] | [TID] | [BEDÖMD KATEGORI] | [FUNGERANDE KONTROLL] |

En nödvändighetsbedömning ska kopplas till den funktion besökaren faktiskt har bett om. LocalStorage och sessionStorage är inte automatiskt undantagna bara för att de inte heter cookies. Det frivilliga utkastet får redan ett uttryckligt val med tydlig information.

Om frivillig analys senare införs, använd en lösning som **hindrar laddning och enhetsåtkomst före samtycke**, tillåter lika lätt nej, erbjuder kategoriinställningar och en ständig väg att ändra/återkalla valet. Exakt gränssnittstext:

> **Valfria kakor**
> Med ert tillstånd använder vi [VERKTYG] för [SPECIFIKT ÄNDAMÅL]. Ni kan använda webbplatsen utan det. Ändra eller återkalla ert val när som helst under Cookieinställningar.
>
> Knappar: **Avvisa valfria** · **Välj inställningar** · **Godkänn valfria**

Nu finns inget sådant analysverktyg att aktivera. Lägg därför inte till en skenbanner. Ett faktiskt framtida verktyg kräver leverantörsspecifik blockering, återkallelse, borttagning där möjligt, överföringsbedömning och test; en generisk `if (consent)`-rad är inte tillräcklig för att verifiera allt detta.

## D. Ångerrätt och återbetalning vid verkliga distansavtal

Följande grundtext gäller när avtalet omfattas av lagstadgad ångerrätt för en tjänst. Den måste kompletteras med kontaktuppgifter, korrekt ångerinformation och standardblankett samt anpassas till faktisk leverans:

> Ni har rätt att frånträda avtalet inom 14 dagar från den dag det ingicks. Meddela oss tydligt på [MEJL ELLER POSTADRESS] att ni vill använda ångerrätten. Ni kan använda standardblanketten för ånger, men det är inget krav.
>
> När ni använder ångerrätten återbetalar vi mottagna betalningar utan onödigt dröjsmål och senast 14 dagar efter att vi tagit emot ert meddelande. Vi använder samma betalningssätt om ni inte uttryckligen har gått med på något annat, och tar ingen avgift för återbetalningen. Ersättning för redan utförd del får bara tas ut när lagens förutsättningar är uppfyllda.

Om tjänsten ska påbörjas under ångerfristen behövs en separat bedömning och korrekt uttrycklig begäran/information. Dölj inte detta i allmänna villkor. Att fotograferingen gäller ett bröllop på en viss dag upphäver inte automatiskt ångerrätten; se Konsumentverkets specifika svar i källorna.

**Onlineavtal:** sedan 19 juni 2026 krävs en lättillgänglig elektronisk ångerfunktion när ett avtal med ångerrätt ingås genom ett onlinegränssnitt. Den måste låta konsumenten identifiera avtalet, uttryckligen bekräfta frånträdet och få ett mottagningsbevis i varaktig form med tidpunkt. Lämpliga knapptexter är ”Ångra avtalet” och därefter ”Bekräfta frånträdet”. Det kräver en riktig mottagare, registrering och bekräftelse; inget sådant kontraktsflöde finns i denna förhandsversion. Ingen falsk funktion har lagts till.

## E. Text intill ett framtida formulär som faktiskt skickar

Använd först när formuläret har en verifierad mottagare och policy A är komplett:

> Vi använder uppgifterna för att svara på er förfrågan och förbereda en eventuell bokning. En förfrågan innebär ingen bokning eller betalning. Läs hur vi hanterar personuppgifter i integritetsinformationen.

Primär knapp: **”Skicka förfrågan”**. Visa mottagningsbekräftelse först efter att servern har bekräftat mottagandet; vid fel ska uppgifterna finnas kvar för nytt försök. Nuvarande lokala funktion behåller **”Granska utkastet”**.

Kräv inte ”Jag samtycker till integritetspolicyn” som generell grund. Om nyhetsbrev verkligen införs kan ett separat, frivilligt och omarkerat val exempelvis heta: ”Ja, jag vill få inspiration och erbjudanden via e-post. Jag kan avsluta prenumerationen när som helst.” Lägg inte till det utan en verklig funktion och dokumenterad grund.

## F. Kontrast och manuell tillgänglighetskontroll

Beräknad relativ luminans enligt WCAG, för opaka färger:

| Text / bakgrund | Kontrast |
|---|---|
| `#282720` / `#faf8f2` | 14,11:1 |
| `#62645c` / `#faf8f2` | 5,65:1 |
| `#24584e` / `#faf8f2` | 7,66:1 |
| `#faf8f2` / `#24584e` | 7,66:1 |
| `#62645c` / `#eeece4` | 5,08:1 |

Detta verifierar inte blandningar med fotografier eller glas. Om en rubrik över en bild inte klarar kontrasten är en möjlig robust ersättning en täckande textyta:

```css
/* Använd på den faktiska textytan om renderad bildkontrast inte håller. */
.photo-text-surface {
  color: #faf8f2;
  background: #282720;
  padding: 1rem 1.5rem;
}
```

Manuellt återstår: tangentbord genom alla sidor och dialoger, skärmläsarens ordning/etiketter, 200–400 % zoom, 320 CSS-pixlars bredd, pekmål, synligt fokus, felmeddelanden, text över alla bildlägen, Safari/Firefox samt webbplatsens och operativsystemets reducerade rörelse. Kontrollera även 390 × 844 och en bred desktop. Automatisk kortrotation har paus, stannar vid fokus och under dialoger och ersätts av stilla rutnät vid reducerad rörelse.

Miljön nekade den hanterade förhandsvisningens port med `EPERM` vid start, även efter miljöomstarten. Någon visuell webbläsargranskning eller nätverks-/cookieinventering har därför inte kunnat slutföras. JSDOM-tester verifierar beteende med simulerad geometri, inte layout, GPU-effekter eller juridisk tillgänglighet.

## G. Företagsidentitet och bildrättigheter

Ersätt hakparenteserna med verifierade uppgifter. Använd rätt juridisk person; fotografens tilltalsnamn är inte automatiskt företagsnamnet.

```html
<address class="business-details">
  <strong>[FULLSTÄNDIGT FÖRETAGSNAMN]</strong><br>
  Organisationsnummer: [ORGNR]<br>
  [POSTADRESS, POSTNUMMER, ORT, LAND]<br>
  E-post: [VERIFIERAD KONTAKTADRESS]<br>
  Telefon: [VERIFIERAT KONTAKTNUMMER]<br>
  [MOMSREGISTRERINGSNUMMER OM TILLÄMPLIGT]
</address>
```

För varje publicerad bild: dokumentera filnamn, upphovsperson, källa, licensversion och hämt-/köpdatum, tillåten användning samt eventuellt modell-/reklammedgivande. För egna bröllopsbilder behövs även bedömning av de fotograferades personuppgifter och rättigheter. Svensk lag om namn och bild i reklam kräver samtycke när annans personbild utnyttjas i marknadsföring. Unsplash anger att deras bildlicens inte garanterar alla ytterligare rättigheter.

Nuvarande korrekta koncepttext är: **”Fotografierna är exempel från Unsplash, inte verk av Kerolos.”** Texten är inte ett tillstånd. Om rättigheterna inte kan verifieras ska bilden ersättas innan den används i kommersiell marknadsföring.

## H. Kontroller som kräver faktisk driftinformation

1. Inventera publiceringsplattform, inloggning, hosting, e-post och eventuellt framtida bokningssystem. Fastställ respektive roll, data, mottagare, behandlingsländer, lagring och raderingsmöjligheter. Ingå biträdesavtal där rollen kräver det; utred överföringar utanför EU/EES.
2. Inspektera den publicerade miljön i en ren webbläsarsession: nätverksanrop, kakor och annan lagring före val, efter nekande och efter återkallelse. Upprepa för mobil och inloggning. Serverloggar kräver leverantörsunderlag, inte bara klientinspektion.
3. Inför en verklig backend först med servervalidering, storleksgränser, skydd mot missbruk, lämpligt ursprungs-/CSRF-skydd, behörigheter, säker loggning och automatiserad gallring. Klientvalidering är en användarhjälp, inte ett säkerhetsskydd.
4. Kontrollera faktiska säkerhetshuvuden och stöd för CSP i hostingmiljön. En CSP får inte blockera plattformens privata inloggning eller de avsiktliga lokala effekterna. Lägg inte in en gissad policy och kalla den verifierad.
5. Bedöm tillgänglighetslagens tillämpning på den verkliga e-handelstjänsten och eventuellt mikroföretagsundantag. Verifiera pris-/momsuppgifter, avtalsbekräftelse i varaktig form, klagomålshantering och tillämpliga regler i de EU-länder som försäljningen faktiskt riktas till. En svensk lagvalsklausul kan inte automatiskt undanröja tvingande konsumentskydd.

## Källor

- [IMY: avtal med den registrerade](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/rattslig-grund/avtal-med-den-registrerade/) och [de registrerades rättigheter](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/de-registrerades-rattigheter/).
- [IMY: dataskydd för företag](https://www.imy.se/verksamhet/dataskydd/dataskydd-pa-olika-omraden/foretag/).
- [PTS: kakor och undantaget för nödvändiga funktioner](https://pts.se/internet-och-telefoni/kakor-cookies).
- [Konsumentverket: kan vi ångra bokning av bröllopsfotograf?](https://www.konsumentverket.se/fragor-och-svar/3120442/kan-vi-angra-bokning-av-brollopsfotograf/).
- [Konsumentverket: informationskrav vid distansavtal](https://www.konsumentverket.se/marknadsratt-foretag/informationskrav-vid-distansavtal-regler-for-foretag/) och [konsumentinformation om distansavtalslagen](https://www.konsumentverket.se/lagar/lagen-om-distansavtal-och-avtal-utanfor-affarslokaler-konsument/).
- [Riksdagen: distansavtalslagen (2005:59), inklusive ångerfunktionen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-200559-om-distansavtal-och-avtal-utanfor_sfs-2005-59/).
- [PTS: frågor och svar om tillgänglighetslagen](https://www.pts.se/digital-inkludering/lagen-om-vissa-produkters-och-tjansters-tillganglighet/vanliga-fragor-och-svar-om-tillganglighetslagen/).
- [Unsplash: releases and trademarks](https://help.unsplash.com/en/articles/2612329-releases-and-trademarks) och [Unsplashs villkor](https://unsplash.com/terms).
- [Riksdagen: lag (1978:800) om namn och bild i reklam](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-1978800-om-namn-och-bild-i-reklam_sfs-1978-800/).

## Verifieringsunderlag och införda åtgärder

- Åtta självständiga routes med gemensam navigering, sidfot och unika huvudrubriker. Bildbibliotek, paket och om-text ligger inte längre som dolda kopior på startsidan.
- Informationssidorna `/integritet/`, `/kakor/` och `/villkor/` är åtkomliga från varje sidfot. Företagsuppgifter är uttryckligen ofullständiga; ingen falsk juridisk avsändare har lagts till.
- Frivilliga personfält; explicit opt-in för sessionStorage; avmarkering tar bort sparad kopia; Rensa utkastet rensar även sammanfattningen. Blockerad lagring ger korrekt felinformation och stoppar inte formuläret.
- `scripts/check-site.py` kontrollerar lokala länkar, fragment, bilders alt-attribut, resurser och hostingidentitet.
- `scripts/check-pages.cjs` testar verkliga separata sidors initiering, meny, normal/reducerad rörelse, bild- och paketval mellan sidor, gamla länkar, frågeparametrar samt frivillig lagring/återställning/rensning.
- `scripts/check-gallery.cjs` testar de samverkande komponenterna: kortrotation, ljusbox, laddningsfel, filter, paket, kalender, tangentbord och utkast. Webbläsargranskningens kvarvarande begränsning beskrivs under F.
