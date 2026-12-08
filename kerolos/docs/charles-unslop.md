# Charles Unslop: fokuserad startsida och separata undersidor

Källa: [Charles Unslop SKILL.md](https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-unslop/SKILL.md), med `references/signs.md` och `references/tokens.md`. Användaren bad uttryckligen om denna skill och en landing page med resten på egna sidor.

Attribution: Charles Unslop är anpassad från **Unslop av Damir Sokolovsky (@heydamir)**, kombinerad med Emil Kowalskis unslop-design och Charles Lius feedback. Ursprungligt Unslop-material är CC BY 4.0. Denna rapport är en tillämpning och anpassning till Kerolos, inte en kopia av skillens fulltext. Se även [Unslop](https://github.com/heydamir/unslop) och [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Riktning i fem rader

1. Startsidan ska väcka intresse genom stora bröllopsfotografier och en tydlig väg till planering.
2. Bildbibliotek, fotografpresentation, paket och formulär ska ha egna adresser och egna huvudrubriker.
3. Behåll varmt papper, mörk text, en återhållen grön accent och Cormorant Garamond.
4. Ge varje sida en egen komposition: bildsamling, porträtt/text, paketjämförelse respektive ett lugnt formulär.
5. Låt rörelser visa riktning och respons; de uttryckligen önskade korten, bokstäverna och materialeffekterna behålls med paus och reducerad rörelse.

**Koncept:** fotografierna bjuder in; undersidorna hjälper paret att välja.

## Audit och omfattning

Renderingsbaserad granskning kunde inte genomföras: den hanterade Sites-förhandsvisningen nekades att öppna sin port (`EPERM`), även efter miljöomstarten. Följande observationer kommer från faktisk sidstruktur, CSS och beteendetester, inte från påstådda screenshots.

- Den tidigare startsidan bar hela biblioteket, hela fotografpresentationen, alla paket, arbetsprocess, förfrågan och FAQ. Det skapade lång skrollning och konkurrerande uppgifter.
- Navigationen till innehållsdelar behövde ändras från ankarlänkar till riktiga, delbara sidor. Foto- och paketval behövde följa med utan personuppgifter i URL:en.
- Kontaktvyn hade mer dekorativ inramning och bildinnehåll än själva planeringen behövde. Den får nu en enkel kolumn med tydlig stegordning.
- Många generella Unslop-tecken var redan åtgärdade i tidigare arbete: inga påhittade bevis, ornamental statistik, dekorativa pilar eller konkurrerande huvudknappar. Dessa återinförs inte.

Den uttryckliga nya sidstrukturen styr omfattningen. Palett, fotografier och befintlig visuell identitet har bevarats. Någon ytterligare godkännanderunda för denna redan begärda omstrukturering behövdes inte.

## Genomförda pass

**Struktur och subtraktion:** Startsidan innehåller öppningen, det bokstavsanimerade budskapet, automatisk kortstapel, en kort väg till paketen och den fotografiska övergång användaren uppskattade. Hela galleriet, om-texten, paketjämförelsen och formuläret ligger på egna sidor. Den borttagna separata stilsektionen återinförs inte.

**Layout och avstånd:** Biblioteket får en egen rymlig rubrik. Om-sidan börjar med fotografen. Paketsidan fokuserar på priser, innehåll och jämförelse. Kontaktsidan har ett maxbrett formulär och förlorar den extra dekorativa bilden och kortinramningen. Mobilbrytpunkter bevaras och nya tvåkolumnsytor staplas.

**Typografi och färg:** Samma familj och färgtokens används. Stora huvudrubriker förstärker respektive siduppgift. Juridisk text har läsbar radlängd och brödtext; sekundär formulärtext har förstärkts. Beräknad kontrast för platta textytor finns i juridikgranskningen; bildöverlagring är inte visuellt verifierad.

**Text och detaljer:** ”Om Kerolos”, ”Berätta om er bröllopsdag” och konkreta utkaståtgärder ger tydligare orientering. Aktiv sida markeras i menyn. Exempelbilder och exempelpriser fortsätter vara identifierade som exempel. Ingen ”mest populär”-badge utan stöd har lagts till.

**En sammanhållen rörelseupplevelse:** Kortstapeln är startsidans huvudmoment. Sidor har en kort native cross-document-övergång där webbläsaren stöder det; annars vanlig sidnavigation. Den nya inspirationslistan används till dialogöppning från skala 0,97, taktil knapprespons och horisontell stegförflyttning: nästa från höger, tillbaka från vänster. Öppna/stänga och snabba stegbyten avbryter tidigare animationer. FAQ har redan avbrytbar höjdanimation till `auto`. Reducerad rörelse rensar transformationer och gör funktionerna direkta.

Lösenordsfel, temabyte och tooltipkedjor hör inte till de aktuella användarflödena och har inte lagts till för att fylla en checklista. Den befintliga kortstapeln är ett automatiskt stack/rutnätsförlopp, inte en dragkarusell med ändstopp; dess styrning har därför inte ersatts med en annan interaktion. Fotografiernas ljusbox behåller befintliga piltangenter, svep och avbrytbara bildbyten.

## Medvetna undantag

Användaren har uttryckligen bett om automatisk kortstapel, bokstavsvis text, fotografisk parallax, mjuka Apple-liknande hörn, glaseffekt och metall/ShaderGradient. De generella råden om att ta bort dekorativ rörelse eller kursiv editorial typografi används därför inte för att radera den valda identiteten. Effekterna är avgränsade, stannar när de inte syns och har stilla alternativ.

## Slutkontroll

Verifierat i kod/beteendetester: verkliga separata sidor, en H1 per sida, fungerande lokala länkar, menyer, ljusbox även utan fullständigt galleri på startsidan, paket/stil mellan sidor, gamla bokmärken, frivillig utkastlagring, återställning och rensning. Ingen användarinformation läggs i URL-parametrarna. Fel i lagring blockerar inte formuläret.

Återstår manuellt: desktop/mobil-rendering, faktisk textbrytning, skärmläsare och upplevd rörelsekvalitet i webbläsare. De har inte redovisats som godkända.
