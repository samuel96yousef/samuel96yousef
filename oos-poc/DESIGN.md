# Designfilosofi: Lugn yta, sann bild

OOS ska ge organisationen en gemensam och ärlig bild av verkligheten. Gränssnittet ska därför vara lugnt och ärligt. Det ska kännas som ett verktyg man litar på, inte som en dashboard som vill imponera.

Filosofin kommer från problembeskrivningarna. Där står att ett arbetssätt ska fungera i verkligheten, inte bara vara elegant i teorin. Operativsystemet ska också *obönhörligt synliggöra den faktiska situationen, även när verkligheten är obekväm* (problem 11).

## Fem principer

**1. Varje block har en tydlig yta.**
Innehållet ligger i vita kort med hårfin kant på en ljus, sval botten. Då syns det var ett block börjar och var det slutar. Inuti korten skapas struktur med luft, typografi och hårfina linjer. Den enda skuggan är en svag under en utfälld ram, och det finns inga ikoner som dekoration. En ikon används bara när den är själva knappen, till exempel stäng, sök eller ändra.

*Ändrat efter användartest:* den första versionen hade inga rutor alls. Det blev svårt att se var informationen började och slutade, särskilt på detaljsidorna.

**2. Färg betyder vilken sorts följd.**
Appen har tre ytor: sidan är ljust grå, sidomenyn ett steg mörkare, och innehållet ligger på vita kort ovanpå båda. Färgen på det som står där säger vad som följer av det.

| Ton | Betyder |
|---|---|
| Grått | Sker av sig självt. Inget väntar på dig. |
| Blått | Valt, aktivt, eller en mängd i en stapel. |
| Gult | Frågar dig. Nära en gräns, eller väntar på ett beslut. |
| Rött | Stoppat eller över gränsen. |
| Grönt | Klart eller bekräftat. Ett avklarat steg, en koppling som finns. |
| Lila | Härlett av systemet, inte angivet av en människa. |

Varje ton är mätt mot sin egen botten och klarar 4,5:1 i båda lägena. Regeln bakom dem är fortfarande sparsamhet: har allt en ton sticker ingenting ut, och det mesta i appen ska vara grått.

*Ändrat i november 2026:* principen hette tidigare "Färg betyder avvikelse" och tillät bara blått, gult och rött. Den räckte inte när gränssnittet började säga vad som händer härnäst och vad som kräver ett beslut — det är inte avvikelser, men det är följder, och de behövde kunna synas.

**3. Siffror i klartext.**
Timmar är den gemensamma valutan. Varje vy börjar med det viktigaste. Översikten sammanfattar läget i en mening som går att säga högt på ett möte — en bedömning, inte en uppräkning: den säger vad läget betyder, medan nyckeltalen bär talen och Att titta på bär problemen. Ingenting på en sida står två gånger. Siffror står alltid med enhet och period.

**4. Människor och namn, inte symboler.**
Bara personer har initialer. Domäner, team och system visas med sina namn. Det finns inga färgkodade klossar att lära sig.

**5. Stillhet.**
Rörelse förklarar en förändring, aldrig något annat. Inget blinkar, loopar eller animeras för sakens skull. Systemet följer användarens val av ljust eller mörkt läge och av minskad rörelse.

## Grundelement

| Element | Val |
|---|---|
| Olika slag i bottenraden | En sida som sammanfattar slutar med kort av olika slag, inte flera av samma: en andel som ring, en rangordning som lista. Olika former för olika frågor — ögat hittar snabbare när korten inte ser lika ut. Bottenraden hade förut ett tredje kort med ändringsloggen; den är spårbarhet, inte läge, och hela loggen finns i Inställningar, dit kortets knapp pekade ändå. Med två kort får ringen smal spalt och listan bred: en ring behöver ingen bredd, en lista med namn och staplar på samma rad gör det. |
| Faktapanel | Uppgifter om en sak står i en inramad ruta med etikett och ikon till vänster och värdet till höger, högst två spalter. Tre spalter gör att raden slutar läsas som etikett och värde och börjar läsas som sex saker på rad. |
| Utfälld låda är ett kort | Det som fälls ut ur en tabellrad bär samma vita yta och samma skugga som alla andra ytor med innehåll — inte en tonad ruta inuti en ruta. Den har ett eget synligt namn med handlingarna i linje, och flikarna på egen rad under. Åtta flikar får inte plats bredvid knappar; trängs de ihop wrappar knapparna ned i ett eget band och det läses som ett fel. |
| Lådan i två spalter | Lådans översikt delas i två när den är bredare än 840 px: det som beskriver saken med egna ord till vänster, det som räknas upp om den i en smal spalt till höger. I en enda spalt blir raderna över 900 px långa på en bred skärm, etiketten står kvar längst till vänster och värdet en halv skärm bort, med tomrum emellan. Under 840 px faller spalterna på varandra och faktapanelen återtar sina två spalter. |
| Talen i en ruta | Periodens tal — mätaren, lägesordet och de tre talen — står i en inramad ruta med samma kant som faktapanelen, med en hårfin linje mellan stapeln och talen. Lösa på den vita ytan hänger stapeln och lägesordet långt från varandra utan något som säger att de hör ihop. |
| Kartan läses i bredd | Fabrikskartan har en rad per verksamhetsdomän och tre steg i bredd — verksamhet, team, teknik — i den ordning meningen ovanför den säger. Stegens namn står en gång, över den första raden. Förut stod stegen under varandra i en spalt per domän, så kartan läste uppifrån och ned medan texten sa från vänster till höger, och två tredjedelar av bredden stod tom när domänerna var få. Under 640 px faller stegen på varandra och varje steg får tillbaka sitt namn. |
| Uppräkning tar hela bredden | En rad i faktapanelen vars värde är en uppräkning, inte ett enda faktum, spänner över båda spalterna. I en halv spalt bryts den i tre högerställda stumpar. |
| Raden går att fälla ut | En tabellrad som sammanfattar något med ett tal går att klicka på, och fäller då ut det talet består av under sig själv: vilka delar tiden ligger i och vilket annat arbete som tar den. Raden säger att beläggningen är 83 %; utfällningen säger av vad. Den öppnar sig på plats, inte på en ny sida, och stängs med ett klick till. |
| Konstanten står en gång | Är ett tal lika i varje rad är det inte en kolumn utan ett villkor. Det står som en mening under rubriken, och kolumnen tas bort. Åtta rader som alla säger 960 h lär ingen någonting. |
| Spalten till höger är rader | Uppgifterna i högerspalten står som etikett till vänster och värde till höger, inte som etikett över värde. Sju par staplade blev en 713 px hög spalt; som rader är den hälften och har samma form som uppgifterna i lådorna. |
| Samma mall i varje flik | Lådans flikar delar former: faktapanel för etikett och värde, inramad ruta för periodens tal, tal med etiketten under. Två mallar för samma sak gör att man läser om formen varje gång man byter flik. |
| Titeln bara en gång | Står en persons titel redan som etikett på raden skrivs den inte en gång till under namnet. "Leveransdomänägare · Petra Wallin · Leveransdomänägare" är inte två upplysningar. |
| Objektkort | En sak man kan gå in i — ett team, en leveransdomän, ett system — visas som ett kort i rutnät, alltid i samma ordning: tre band — ett huvud med ikonen för sitt slag i tonad ruta och namnet med läget bredvid, en inramad kropp med uppdraget, mätaren med sin etikett i båda ändar, talen med sina etiketter, och foten med vad som händer härnäst. Hela kortet är knappen. Rutnät före lista när sakerna är jämförbara och få; tabell när de är många och ska sorteras. |
| Åtgärder före läge | På en sida som både visar ett läge och det som behöver lösas står åtgärdslistan först. Läget är bakgrund, åtgärderna är det man är där för. På översikten stod Att titta på under ett 650 px högt kort med leveransdomäner — det man kom för låg under skärmkanten. |
| Procenten bär sin nämnare | En procent i en tabell står med sin grund under sig, i timmar: "50 %" med "av 409 h", "128 %" med "261 h · 56 h över". En procent utan nämnare går inte att handla på — 128 % säger att det är för mycket, 56 h säger hur mycket. Talen räknas på de avrundade värden som står på skärmen, inte på de råa, så att man kan dra dem själv: 261 minus 205 ska bli 56, inte 57. Och ett märke som "minskad" visas bara när minskningen syns i talen; annars står det ett märke om att något hänt utan att något har hänt. |
| Tal med etikett | Ett tal står aldrig ensamt. Etiketten hör till talet och står liten och grå direkt under det, inte som en rubrik ovanför en kolumn. Tre tal ryms på en rad; blir ytan smal faller de till två. |
| Mätarrad | En stapel får en etikett ovanför sig som säger vad den mäter. Står läget redan som ord någon annanstans i samma kort upprepas det inte här. |
| Frågeremsa | Det som väntar på dig står i gul remsa med handlingen i samma remsa, i kortet där saken finns — inte i en egen kö. I ett kort går remsan ut till kanterna och lägger sig längs underkanten; fristående på en sida är den en egen rundad ruta. |
| Graderat val | Där något väljs på en skala med namngivna steg står hela skalan framme: stegen som kolumner, spåret under, och det valda steget ifyllt. Inte en rullista, som döljer skalan och var valet ligger på den. Under ytan är det radioknappar, så piltangenter och uppläsning fungerar. |
| Följd som bricka | Där en rad får en konsekvens står den som bricka i egen kolumn, inte inklämd i en annan. Tonerna är appens vanliga: neutral när följden är väntad, gul när den kräver något av en. Inget grönt — det som är bra bär ingen färg alls. |
| Läget i ett ord | Där ett tal säger hur mycket står ett ord bredvid som säger vad man ska göra åt det: I balans, Nära taket, Över kapacitet, Inget planerat. Ordet har en liten prick i samma ton som avvikelser i övrigt. Gränserna gäller det avrundade talet som visas, så att siffra, färg och ord aldrig kan säga emot varandra. Tonen kommer från `C.loadTone`, en enda regel för hela appen — kopiera den inte in i en vy. Om något *är* en flaskhals avgör motorn på råa tal; det är en annan fråga än hur det ska se ut. |
| Två vyer över samma rader | Där en lista både jämförs och läses finns tabell och kort sida vid sida, med valet i kortets huvud. Tabellen sorterar och jämför, kortet läser ett i taget: uppdrag, läge, tre tal, och vad som händer härnäst. |
| Ändringar går att följa | Ändrar man ett tal sparas vad det var och vad det blev, inte bara att något ändrades. Varje sak visar sin egen historik: fältet, värdet före överstruket, pilen, värdet efter, och riktningen som bricka. Riktningen är ofta det enda man vill veta och ska inte behöva räknas i huvudet. Råa databasvärden översätts — "active" är inte svenska för någon. |
| Förändring som bricka | Skillnad mellan två perioder står som grå bricka med riktning: "↓ 444 h". Grå, inte grön eller röd: att kapaciteten rör sig mellan PI:n är ett faktum, och färg är reserverad för avvikelser. |
| Uppdrag | Varje team och domän säger vad den är till för, under rubriken, med etiketten Uppdrag. Det är en annan sorts text än beskrivningen, som säger vad saken är. Står uppdraget där står det ingen annanstans på sidan. |
| Nästa | Kort som beskriver ett läge slutar med vad som händer härnäst, med klocka: "Nästa: PI 1 2027 · kapaciteten faller 444 h, mest i Arbetsgivarstöd". Appen ska ha framtid, inte bara nuläge. |
| Raden är knappen | I en lista med saker att lösa är hela raden knappen, med en pil i kanten. Inte en knapp per rad: en kolumn med likadana knappar läses som en knapplista i stället för som en lista med problem. Det kritiska bär tonad yta, så att listan har en ordning. |
| Signaler är kort | Det som behöver lösas visas som kort i två spalter, inte som en lista med rader. Som lista låg varje förklaring på en rad som var 700 px bred i ett kort som var 1 070, så två tredjedelar av ytan stod tom till höger. Kortet bär allvaret som ord i sitt huvud, rubriken, tre rader förklaring och en pil; hela kortet är knappen, och det kritiska bär tonad yta så att rutnätet har en ordning utan rubrikrader. Två spalter ned till 560 px innehållsbredd, en därunder — med "så många som ryms" blev kortet 300 px högre på 1024 än på 1440. |
| Allvaret är ett ord | Allvaret står som ord, inte bara som en prick på 7 px: Kritisk, Varning, Info. Med bara pricken såg en varning och en upplysning likadana ut, och färgen var hela skillnaden — den svagaste markören som finns. |
| Kapa efter allvar, inte efter tal | Ska en lista kortas går snittet mellan det som kräver en åtgärd och det som är bra att veta: kritiskt och varningar står, info ligger en knapp bort som "Visa 4 till". Kritiskt göms aldrig. "8 av 10" lade snittet mitt i varningarna och sa ingenting om vad som låg bakom knappen. |
| Text har ett tak i bredd | Förklaringen under en rubrik i en lista bryter senast vid 88 tecken och klipps efter två rader. På 1440 px låg den annars ut över 900 px, och ögat tappar raden långt innan det kommer fram till slutet. Resten är redan sagt på sidan raden leder till. |
| Mätt, inte påstått | Där en regel styr ett tal ska appen visa vad regeln faktiskt gör, räknat på en verklig period, inte bara vad regeln lyder. Kapacitetsreglerna lägger på ett avdrag i taget och räknar om, så att kedjan går ihop. |
| Två plan | Appen har bara två ytor. Sidan är grå och bär ramen: sidomenyn, perioden, bakgrunden. Innehåll ligger på vita ytor som lyfter från den — kort, nyckeltal, sökfältet, periodknappen. En vit yta betyder "här finns något att läsa eller göra". Kortens kant kommer av ljus, inte av en linje: en hårfin ring plus två mjuka skuggor. I mörkt läge faller skuggor bort, så djupet kommer där från en ljusare yta och en ljus linje längs överkanten. Inga gradienter, ingen glöd, inget glas — effekter ligger aldrig ovanpå innehållet. |
| Typsnitt | Geist, med systemets typsnitt som reserv. Brödtext 15 px med radavstånd 1,55, tabeller 14,5 px, etiketter minst 13 px. Tabellsiffror överallt där siffror står i kolumner. |
| Datum | Alltid skrivna som "1 sep 2026", aldrig som 2026-09-01. Perioder som "oktober 2026". |
| Uppgifter | Etikett och värde på en rad med hårfin linje emellan. I smala spalter står etiketten ovanför värdet. |
| Avvikelser | Ljust tonad ruta med gul eller röd kant, överst på sidan. Texten säger vad som är fel och vad man kan göra. |
| Färger | Nästan svart text på vitt, svala skiffergrå toner i tre nivåer för sekundär text och linjer. Blått (`--accent`) för val, aktiv flik, vald sida, fokus och staplar. Ljusblått (`--accent-soft`, `--accent-line`) för ytor och ramar som hör till ett val. Gult och rött bara för avvikelser. All text klarar 4,5:1 i båda lägena. |
| Knappar i tre vikter | **Fylld blå** är sidans enda huvudhandling och står i sidhuvudet. **Blå kant och blå text** är alla andra knappar: de ska synas som knappar utan att man pekar på dem, så kanten är mörk nog att klara 3:1 mot kortet (`--accent-edge`). **Röd text med neutral kant** är Ta bort, som alltid frågar först. En knapp ger efter ett snäpp när man trycker. |
| Val och knapp skiljs åt | Blått betyder både "det här är valt" och "det här går att trycka på". Formen skiljer dem: ett val är fyllt och ligger i en grupp (valt segment, aktiv flik, vald sida), en knapp är en ensam ruta med kant. Färgen är aldrig ensam skillnad: det valda är också fetare. |
| Hovring är grå, valt är blått | Att peka på något ger en neutral grå yta, aldrig en blå. Blå yta betyder att något är valt. Annars går en hovrad rad inte att skilja från den valda raden ovanför eller under. |
| Ytor | Ljusgrå botten. Varje sektion är ett vitt kort med 1 px kant och rundade hörn, 24 px luft inuti. Underkanten är 2 px, så att kortet får tyngd mot ytan utan skugga. I mörkt läge är botten mörkare än korten. |
| Nyckeltal | Egna små kort i ett rutnät som bryts efter bredden. Etikett, tal och förklaring hör synligt ihop. |
| Högerspalt | Ett eget kort. Grupperna i den skiljs av en linje. |
| Tabeller | Går kant i kant i kortet. Hårfina linjer mellan raderna, ingen bakgrund i rubrikraden. Texten linjerar med kortets rubrik. |
| Beläggningsstaplar | En sorts stapel i hela appen för belastning mot kapacitet, så att den går att läsa utan att tänka efter. Stapeln är alltid lika lång och betyder 0–120 % av radens egen kapacitet. Korta och långa staplar finns inte, och storleken i timmar står i egna kolumner. Ljus del fram till strecket är kapaciteten (100 %), blå del är belastat och randig röd del efter strecket det som går över. Procenten står före stapeln, gul från 90 % och röd över 100 %. Där en del hör till ett val är den mörk och resten ljusblå. Domänmoln, nyckelroller och allokering är grå, eftersom 100 % där är normalt. Ett mål visas som ett skuggat fält. En andel som inte kan gå över 100 %, som modellens täckning, fyller hela stapeln utan streck. |
| Storleksstaplar | Bara där det inte finns någon kapacitet att jämföra med, som varifrån arbetet kommer: längden är timmar mot den största raden, utan ljus del och utan streck. |
| Tidsbudget | En enda stapel mot det som finns: en persons tid, ett teams kapacitet eller ett initiativs investering. Delarna står i ordning, ett streck markerar det som finns och det som går över är randigt rött. |
| Sidomeny | Vit yta mot den grå sidan. Fyra namngivna grupper: Uppföljning, Arbete, Organisation och Resurser. Grupprubriker i gemener, 11,5 px i ljus grå med en linje mellan grupperna, så att de inte förväxlas med menyval: skillnaden bärs av storleken, färgen och linjen, inte av versaler. Varje menyval har en enkel linjeikon för igenkänning, det enda stället med ikoner utan egen funktion. Vald sida har ljusblå ruta, blå text och blå ikon, fet stil, precis som valt segment och aktiv flik. Markeringen ligger i rutan, inte vid fönsterkanten. Inställningar och perioden ligger i foten, och perioden går att byta med pilarna. Perioden är en PI som standard, annars ett år eller en månad. Perioden är en knapp: den öppnar ett litet fönster med Visa per (PI, År, Månad), datumen, Gå till i dag och en länk till PI-kalendern. Fönstret stängs med Esc eller ett klick utanför. Menyn får plats utan att rulla ned till 680 px skärmhöjd: på låga skärmar blir raderna tätare och undertexten vid logotypen döljs. Är skärmen ännu lägre rullar bara grupperna, med en skugga i kanten, medan sök, inställningar och period står kvar. |
| Arbetstyper | Utveckling, förvaltning och utredning skiljs åt med tre toner av blått, från mörkt till ljust, och står alltid med förklaring. Förvaltningen står först på teamets arbetskort. Saknas den visas en streckad rad med en knapp för att lägga till den. Färgen är reserverad för det som är över kapaciteten. |
| Tidslinje | Rader i html med tunna staplar på en tolv månaders axel. Standard är att gruppera efter beroendekedja: det som hänger ihop står under varandra, det som måste bli klart först överst, och kedjan med störst risk först. Epiker utan beroenden är hopfällda sist. Ett beroende är en romb på den väntande epikens rad, där det den väntar på blir klart, med en lodrät linje upp till stapeln. Grå romb är i fas, gul har risk, röd blir klar för sent och då ritas glappet som en röd streckad linje. En röd prick efter namnet betyder att teamet är fullt i ett område som epiken behöver. Ett klick fäller ut epikens beroenden, risker och kompetensläge direkt under raden. Grupperat per team eller initiativ står det som hänger ihop långt isär, så där syns linjerna bara för den epik man pekar på eller har fällt ut. I en smal ruta står namnet ovanför stapeln. |
| Kopplingar | Tre listor i stället för ett flödesdiagram: varifrån arbetet kommer (störst först), team och kompetensområden (mest belagt först, så att flaskhalsarna står överst). Varje rad har tal i klartext och en stapel mot kapaciteten. Ett val filtrerar de andra listorna till det som hänger ihop med valet och sorterar dem efter det de visar. Staplarna glider till valets del: blå del hör till valet, ljusblå del är annat arbete. Väljer man ett team visas dess kompetensområden med ledigt och för mycket, väljer man ett område visas varje teams läge i det, också team som har ledig tid där. Linjer ritas bara för valet, med tjocklek efter timmar och rött till ett område som är fullt. I en smal ruta staplas listorna och bara valet står kvar i sin lista. |
| Beroendekedja | Det epiken väntar på, epiken och det som väntar på den, som rutor med pilar emellan. Risken står i klartext i rutan, med gul eller röd kant. I en smal ruta staplas kolumnerna och pilarna pekar nedåt. |
| Beroende i en lista | Ett beroende i en lista ritas med samma rutor som kedjan: den som väntar, orden "väntar på", och den som den väntar på, med gul eller röd kant på den senare. Riktningen är hela poängen med ett beroende och går inte att läsa ur en mening som rinner över en rad. I en smal yta ligger rutorna under varandra med en pil nedåt. |
| Konsekvensen bär talet | En bricka som säger samma sak på varje rad säger ingenting: "Risk" i ett kort som heter Beroenden med risk är en kolumn utan innehåll. Brickan ska säga hur illa det är, med ett tal när det finns ett: "61 dagar sent" i stället för "Blir klar efter att epiken ska vara klar". Raderna sorteras efter brickan, värst först. |
| Andel som ring | En del av en helhet visas som ring, inte som fylld tårta och inte som hundraprocentsstapel: mitten bär summan, så det syns vad hundra procent är, och appen har redan ringen som form för andel. Delarna står störst först i fyra toner av blått, med mellanrum emellan, och listan bredvid har samma ordning med namn, timmar och procent i egna kolumner. Tonerna tonas bort från kortets yta — i ljust läge mot vitt, i mörkt läge mot textens ljusa ton — annars blir de minsta delarna nästan botten i mörkt läge. Ringen svarar på en enda fråga: hur stor del. Ska delar jämföras med varandra är stapeln bättre. |
| Investering | Initiativets investering är en stapel där varje team har en blå del för sina beslutade epiker, förslagen står streckade efter och ett lodrätt streck markerar investeringen. Det som går över är randigt rött efter strecket. Talen står i nyckeltalen ovanför, stapeln visar proportionerna. Under står vad förslagen betyder och, när epikerna går över, vilka val som finns. Över visas gult, eftersom det är ett beslut som ska fattas och inte ett fel. Utan investering står en uppmaning att sätta en. |
| Period för period | En tabell med en beläggningsstapel per period mot teamets kapacitet: blå del epiken, ljusblå del annat arbete och randig röd del det som går över. Ett förslag ritas streckat, som beläggningen skulle bli om det beslutas. |
| Det som behöver lösas | Ett block per kompetensområde, inte per team, och varje block är en inramad ruta — två områden skilda bara av en hårfin linje rann ihop när spalterna inuti var olika långa. Rubriken säger områdets namn och beskedet i ett ord: Räcker, eller Räcker inte, X h kvar. Under det en mätare: det som saknas mot det som faktiskt går att hämta, som en stapel. 129 av 1 303 är lite, 129 av 140 är nästan allt, och den skillnaden syns inte i två tal bredvid varandra. Sedan två kolumner med en linje emellan, för timmar ska flyttas från höger till vänster. Behöver listar teamen som saknar området, med beläggning och epikerna som driver behovet. Kan hämtas från listar först personer med ofördelad tid, sedan team med ledigt i området. Samma förslag upprepas inte under flera team. På smal skärm hamnar kolumnerna under varandra och linjen går över i stället för vid sidan. |
| Förslagslistan slutar när behovet är täckt | En lista med ställen att hämta tid från slutar när det som saknas är täckt, högst fyra rader, minst två. Behövs 129 h och första raden har 205 h är de fem därefter inte mer sanna, bara längre — och de drog ut spalten 300 px under grannen bredvid, som bara hade två rader. Summan av resten står kvar på sista raden, så inget tal försvinner. |
| Flaskhalsmatris | Team × kompetensområde med en liten beläggningsstapel per cell och procenten ovanför, så att det trånga syns utan att man läser talen. Talet är grått och får färg först från 90 % (gult) och över 100 % (rött). Saknar teamet kompetensen för arbetet är cellen röd och stapeln helt randig. Har teamet inte området är rutan tom. Teamen står mest ansträngt först och områdena i samma ordning som tabellen ovanför. Raden man pekar på markeras, och varje cell förklarar sina timmar. |
| Datumväljare | Egen komponent i stället för webbläsarens. Fältet visar datumet som "1 okt 2026" och går att skriva i: 2026-10-01, 1 okt, 1/10 och 1.10.2026 fungerar, och ett datum som inte finns markeras rött. Kalendern är lika bred som fältet (248–268 px) och visar bara de veckor månaden har, så att den står i proportion till formuläret. Den har månaden som rubrik med pilar, veckonummer, en prick under i dag och vald dag i blått. Ett klick på rubriken visar årets månader. För Från och Till syns perioden som ett svagt blått band, och i Till går dagar före startdatumet inte att välja. Snabbval efter vad fältet gäller: I dag och Nästa månad för start, Månadens slut och Ett år för slut. Pilar, PageUp/PageDown och Enter fungerar, Esc stänger. |
| Rullistor | Egen komponent i stället för webbläsarens. Bock för valt alternativ, grupper med rubrik, undertext i grått och sökfält när listan har fler än åtta alternativ. |

## Samma ord för samma sak

| Ord | Betyder | Används som |
|---|---|---|
| Kapacitet | Timmar som finns, efter avdrag | "Kapacitet i oktober 2026" |
| Belastat | Timmar som går till beslutat arbete | Kolumn och not: "556 h belastat" |
| Ledigt | Kapacitet minus belastat | "136 h ledigt", negativt i rött |
| Beläggning | Belastat delat med kapacitet, i procent | Alltid "Beläggning", aldrig beläggningsgrad eller belastning |
| Allokering | Hur stor del av sin tid en person ger ett team | Procent per medlemskap, "Allokerat" i timmar |
| Arbete | Epikerna, det som belastar | Rubriker som "Arbete i oktober 2026" |

## Sidmönster

| Del | Regel |
|---|---|
| Sidhuvud | Namnet på sidan, en mening om vad den visar och högst en blå knapp till höger. |
| Nyckeltal | Fyra rutor. Etiketten är ett substantiv ("Team", "Beläggning"), aldrig "Totalt antal …". Varje ruta har en förklaring under talet. |
| Listor | Kortet heter "Alla …" och upprepar inte sidrubriken. Sökfältet står till höger i kortets huvud. |
| Tabeller | Sifferkolumner har rubriken till höger, ovanför talen. Sorteringspilen följer sista ordet och hamnar aldrig ensam på en rad. Namn står i halvfet stil med en grå undertext. |
| Korthuvud | Rubrik och förklaring till vänster, knappar och val till höger. De bryts bara ned under rubriken när ytan är för smal. |
| Kategorier | Typ och kategori är vanlig text. Märken används bara för det som avviker, till exempel Förslag, Saknas eller Flaskhals. |

## Sökning

Samma sökregler gäller överallt: i tabellerna, i den globala sökningen och i rullistorna (`OOSUtil.matcher`).

| Regel | Exempel |
|---|---|
| Alla ord måste finnas, i valfri ordning och i vilket fält som helst | "konsult kundportal" hittar konsulter i Kundportal Team |
| Versaler, å, ä och ö spelar ingen roll | "doman" hittar "Verksamhetsdomän" |
| Tal hittas med och utan mellanslag | "2594" hittar "2 594 h" |
| Tabeller söker i allt som står i raden | Även kolumner som är dolda på smal skärm, och det vyn lägger till, till exempel alla kompetenser för en arbetare |
| Träffarna markeras | Gul markering i tabellen och i sökresultatet, det enda stället där gult inte betyder avvikelse |
| Antal träffar visas, och sökningen går att rensa | "3 träffar bland 20 system · Rensa". Esc tömmer sökfältet. |

**Global sökning** öppnas med Ctrl+K (⌘K på Mac), med / när man inte skriver i ett fält, med Sök i menyn eller med förstoringsglaset i toppfältet på mobil. Den hittar sidor, arbetare, team, leveransdomäner, verksamhets- och IT-domäner, system, initiativ, epiker och kompetenser. Träffar i namnet rankas före träffar i beskrivningar och kopplingar, och gruppen med den bästa träffen visas först. Piltangenterna väljer och Enter öppnar.

## Text

Texten ska få plats och läsas lätt, oavsett hur lång den är eller hur smal ytan är.

| Regel | Hur |
|---|---|
| Storlek efter yta | Sidrubrik, inledning och stora tal skalar med den yta de står i (container-enheter), inte med fönstret. Ett nyckeltal i en smal ruta blir mindre än samma tal i en bred. |
| Tal som inte får plats | Tal med hårt mellanslag, som "152 380 kr", krymps tills de får plats, ned till 60 % av normal storlek. |
| Långa sammansatta ord | Etiketter och rubriker får mjuka bindestreck vid vanliga leder: "verksamhets-domän-ansvarig". Bindestrecket syns bara om ordet behöver brytas. Knappar, flikar och data (namn i tabeller) avstavas inte. |
| Radbrytning | Rubriker bryts jämnt (text-wrap: balance). Stycken undviker ett ensamt ord på sista raden (text-wrap: pretty). Kolumnrubriker får bryta mellan ord, utom över sifferkolumner. |
| Metaraden | Punkterna mellan delarna syns aldrig först på en rad. |
| Ord efter antal | "1 medlem", "3 medlemmar". Använd `OOSUtil.plural`. |
| Perioder | "oktober 2026" och "Q4 2026". Inte "2026-Q4". |
| Storlek i rem, aldrig px | Varje teckenstorlek står i rem, även golv och tak i `clamp()`. Den som höjt webbläsarens grundstorlek ska få större text, inte bara kunna zooma. Sidomenyns bredd står också i rem, annars klipps "Verksamhetsdomäner" till "Verksamhets…" för just de användarna. |

Kontroll: inget element med text får bli bredare än sin ruta, på någon sida, i någon bredd från 320 till 1920 px, även med mycket långa namn.

## Ord i gränssnittet

Appen ska låta som en kollega som redovisar ett läge, inte som en produkt som vill sälja sig själv.

| Regel | Hur |
|---|---|
| Inga utropstecken | Varken i rubriker, knappar eller notiser. |
| Punkt bara efter hela meningar | Rubriker, etiketter, knappar och kolumnrubriker slutar utan punkt. Kortens underrubriker och notisernas bekräftelser är hela meningar och behåller sin. |
| Inga säljord | Inte "kraftfull", "sömlös", "smart" eller "AI-driven". Appen beskriver vad den visar. |
| Ingen hälsningsrubrik | Sidans titel namnger sammanhanget: sidnamnet eller perioden, som "Läget i november 2026". Aldrig "Välkommen tillbaka". |
| En förändring säger vad den jämförs med | "14 h mer än förra PI", aldrig bara "+14 h". |
| Ingen kursiv för betoning | Betoning kommer från storlek, färg och placering. |
| Ett talformat per sida | Står ett tal som "152 380 kr" står nästa inte som "152 380,50 kr". |
| Inga påståenden som inte går att kontrollera | Varje tal i appen ska gå att följa tillbaka till sin källa. |

Två ställen avviker medvetet från en vanlig regellista, så att de inte tas upp vid nästa granskning:

- **Teckenvikter.** Appen använder sex steg i Geists variabla axel, inte två. Hierarkin bärs ändå av storlek och färg; vikten förstärker bara.
- **Mellanrum.** Måtten är `clamp()`-steg som växer med ytan, inte ett fast 4 px-raster. Ett raster skulle platta till den responsiviteten.

## Detaljsidor

Alla detaljsidor har samma ordning, så att man vet var man ska titta:

1. **Rubrik.** Namnet, och under det en rad om vad det är och var det hör hemma, till exempel "Tech Lead · Anställd · Kundportal Team".
2. **Avvikelse.** Bara om något är fel, till exempel överallokering eller saknad teamledare. Texten säger vad man kan göra åt det.
3. **Faktarad.** De tre eller fyra viktigaste talen för just den här saken, med en kort förklaring under varje tal. Rött eller gult bara om talet avviker.
4. **Huvudinnehåll** till vänster: det man arbetar med, till exempel var tiden går, medlemmar eller kompetenser.
5. **Uppgifter** i en smalare spalt till höger: egenskaper, kopplingar och ägare. Under 900 px hamnar spalten under huvudinnehållet.

**Listor med detaljer** (domäner, system och kompetenser) fäller ut detaljerna direkt under raden man klickar på. Raden rullas upp överst, så att detaljerna syns utan att man letar längre ned på sidan. Ett klick till fäller ihop raden, och bara en rad är öppen åt gången. En pil framför namnet visar att raden går att fälla ut. En länk från en annan sida öppnar rätt rad, på rätt sida i listan.

Den utfällda raden och detaljerna under den (lådan, `C.drawer`) har samma mall överallt:

- **En vit ram inom kortet.** Raden står kvar på vitt, med pil och namn i blått. Detaljerna ligger i en vit ram med tunn blå kant och rundade hörn, inom kortets marginaler, så att inget går ut kant i kant. Ramens huvud är ljusblått och håller flikarna och handlingarna. Tabeller i ramen går kant i kant i ramen, inte utanför den. Ingen grå yta, och raden blir inte grå när pekaren står kvar efter klicket.
- **Raden är rubriken.** Lådan upprepar inte namnet synligt, bara för skärmläsare. Det som redan står i en synlig kolumn, som beskrivningen eller kapaciteten, står inte en gång till. Döljs kolumnen på en smal skärm visas det i lådan i stället.
- **Överst** flikar eller en ingress till vänster och handlingarna till höger. Redigera är en vanlig knapp. Ta bort är röd text utan ram och frågar alltid först.
- **Kopplingar** står som listor med en etikett för rollen: mörk för den viktigaste (Ansvarar, Primär), ljus för resten (Bidrar, Stödjande). Knappen för att koppla bort syns när man pekar på raden eller ger den fokus, och alltid på pekskärm. Att lägga till är en knapp med text, till exempel "Koppla team", aldrig ett ensamt plustecken.
- **Uppgifter** som etikett och värde, i en egen spalt. Lådan delas i tre spalter när det finns plats och staplas i en smal ruta. Team, arbetare, epiker och initiativ har egna detaljsidor, eftersom de innehåller mer.

Uträkningar visas inte hela tiden. De ligger bakom en rad som "Så räknas den tillgängliga tiden" och fälls ut när någon vill veta.

Översikten visar läget, inte strukturen: beläggning, ledigt, tid som inte är fördelad och det som behöver lösas. Signaler av samma slag samlas till en rad med antal och en länk till sidan där de löses ("5 kompetenser bärs av en person"), i stället för fem rader som säger samma sak. Hur organisationen är uppbyggd står på leveransdomänen och i organisationskartan. Kortet per leveransdomän har två rader: namn och kapacitet, sedan beläggningen som stapel med procenten före och ledig tid i högerkanten. Förändringen till nästa period står i nyckeltalen ovanför, inte en gång per rad.

Varje uppgift visas en gång. Det finns ingen sammanfattning som upprepar det som redan står på sidan. En bild står inte en gång till som lista: kopplingskartan visar själv vad en vald ruta hänger ihop med, och under den står bara luckorna, det man kan göra något åt. Vill man veta mer går Öppna till delens egen sida.

För en arbetare visar en **tidsbudget** hur den tillgängliga tiden fördelas på team och domänroller. Ett streck markerar den tid som finns. Det som går utöver är randigt rött. Under stapeln står varje åtagande med timmar och en knapp för att ändra det.

Ett team har samma tidsbudget, men för arbete: teamets epiker mot teamets kapacitet. Förslag står inom parentes och räknas inte.

## Konsekvens innan beslut

Den som lägger till eller ändrar en epik ser konsekvensen innan den sparas (problem 17). Formuläret visar teamets beläggning före och efter, period för period, och säger med en mening om teamet har plats. Går det över kapaciteten blir rutan röd och texten säger vad som behöver hända: flytta, minska eller skaffa mer kapacitet.

Ett förslag belastar inte teamet. Dess detaljsida visar ändå vad beläggningen blir om det beslutas, så att beslutet kan fattas med siffrorna framför sig.

Konsekvensen visas också per kompetensområde. Har teamet plats totalt men inte i test eller krav, säger rutan det: "Teamet har plats totalt, men Test & QA blir en flaskhals". En flaskhals ska synas där beslutet fattas, inte först när arbetet har kört fast.

## Skrollning och formulär

Man ska skrolla på ett ställe i taget och aldrig för att hitta det viktigaste. Reglerna gäller hela appen:

| Var | Regel |
|---|---|
| Sidan | Sidan skrollar lodrätt. Inget annat skrollar i onödan. |
| Korta formulär | Dialog på 540 px. Den ska rymmas utan att skrolla på en skärm från 1280 × 720. Ett formulär som inte ryms har för många fält och ska delas eller bli brett. |
| Långa formulär | Bred dialog, i dag bara epiken. På breda skärmar tre spalter: fälten, det som påverkar kapaciteten (kompetensbehov och beroenden) och konsekvensen. Mellanbrett två spalter med konsekvensen överst till höger, smalt en spalt med konsekvensen sist. Utan team står en uppmaning där konsekvensen kommer. |
| När en dialog ändå skrollar | Bara innehållet skrollar. Rubrik och knappar står kvar, fälten till vänster står still, och en skugga i kanten visar att det finns mer. |
| Sidan bakom | Står still när en dialog är öppen, så att man inte skrollar två saker. |
| Hjälptexter | En rad, och bara när de gäller. Till exempel syns förklaringen av förvaltning först när man väljer Förvaltning, och att förslag inte belastar först när man väljer Förslag. |
| Mobil | Dialogen är ett ark som fyller skärmen. Där är skrollning i arket naturlig. |
| I sidled | Bara breda matriser, till exempel flaskhalsmatrisen och mätvärdena. Första kolumnen står kvar och kanten skuggas. Flikar som inte ryms rullar i sidled och tonas ut i kanten. |
| Skrollister | Tunna och i appens toner, överallt. |

## Layout

Appen ska fungera i alla fönster, från en mobil till en bred skärm och från helskärm till ett halvt fönster bredvid något annat. Därför följer layouten ytan som finns, inte vilken sorts enhet det är.

| Del | Hur den anpassar sig |
|---|---|
| Mått | Marginaler, rubriker och avstånd växer flytande mellan ett golv och ett tak. Innehållet blir högst 1 360 px brett. Löptext hålls till cirka 70 tecken per rad. |
| Meny | Fast till vänster från 960 px. Smalare fönster får ett toppfält och en meny som dras ut. |
| Komponenter | Följer innehållsytans bredd (container queries), inte fönstrets. Nyckeltal, kolumner och sidopaneler bryts om när ytan blir smal, oavsett om menyn syns. |
| Tabeller | Mäts efter varje omritning. Får tabellen inte plats döljs först mindre viktiga kolumner, som också finns i detaljvyn. Under 600 px blir varje rad ett kort med etikett och värde, med en sorteringslista ovanför. Matrisen rullar i sidled med första kolumnen fast. |
| Organisationskartan | Räknar ut rutornas bredd ur ytan och får alltid plats. Smala rutor får två rader text. Under 640 px visas samma kolumner som nivåer uppifrån och ned. |
| Dialoger | Centrerade på stora skärmar. Under 560 px blir de ett ark som glider upp nerifrån. |
| Pekskärm | Knappar, flikar och sidnummer får minst 40 px träffyta. |

Regel: sidan rullar aldrig i sidled. Bara en tabell som inte kan bli smalare, som matrisen, får rulla inom sin egen yta.

## Rörelse

Rörelsen ska få appen att kännas levande när man gör något, inte när man tittar på den. Den bygger på [anime.js](https://animejs.com) (MIT) i `js/vendor/` och samlas i `js/motion.js`.

| Händelse | Rörelse | Tid |
|---|---|---|
| Ny sida | Sektionerna tonas fram uppifrån och ned. Staplar växer från noll och nyckeltal räknas upp. | 360–650 ms |
| Ny flik | Samma sak, men bara för flikens innehåll. Sidhuvudet står still. | 360–650 ms |
| Ny post i en lista | Bara detaljvyn tonas fram. Listan står still. | 300 ms |
| Ändrad data | Staplar, ringar och siffror glider från det gamla värdet till det nya. Tabellrader som byter plats glider dit. | 420–600 ms |
| Organisationskartan | Rutorna glider till sina nya platser med en lätt fjäder. Linjerna ritas ut från den valda rutan och utåt. Streckade linjer tonas in. | cirka 500 ms |
| Tidslinjen | Staplarna växer ut från sitt startdatum, en i taget. Sedan dyker romberna upp och linjerna ritas. Pekar man på en epik lyser hela dess kedja upp, i flera led, och resten tonas ned. En utfälld rad tonas fram under raden. | 560 ms, romber efter 0,5 s |
| Kopplingarna | Staplarna växer fram första gången. Vid ett val glider varje del av staplarna till sitt nya värde, nya rader tonas in och linjerna ritas från vänster till höger. | cirka 500 ms per steg |
| Beroendekedjan | Epiken först, sedan rutorna på var sida, sist pilarna mellan dem. | cirka 900 ms |
| Dialog och notis | Tonas in och glider upp några pixlar. | 240–260 ms |
| Sökning och bläddring | Ingen rörelse. Man skriver och läser samtidigt. | – |

Regler:

- Gränssnittets egen kurva är `--ease`, `cubic-bezier(0.23, 1, 0.32, 1)`: snabbt ur startblocket, lång mjuk inbromsning. Knappar, rader och fält ligger på 150 ms. Längre tid används bara när rörelsen skildrar något som faktiskt tar tid.
- Inget enskilt längre än 0,8 sekunder. En bild får byggas upp i steg, i den ordning man läser den. Inga loopar. Ingen studs utöver fjädern i kartan.
- Rörelse visar varifrån något kommer: ett tal räknas från sitt gamla värde, en ruta glider från sin gamla plats.
- Den som valt minskad rörelse i operativsystemet får inga animationer alls.
- Animationen städar efter sig. När den är klar finns inga kvarvarande stilar i sidan.
- Om biblioteket inte laddas fungerar allt som förut, utan rörelse.

## Tillgänglighet

Lugn får inte betyda svårläst. Kraven är:

- All text klarar WCAG 2.1 AA, det vill säga minst 4,5:1 i kontrast, i både ljust och mörkt läge. Det gäller även den grå hjälptexten och blå text på ljusblå yta.
- Fokusramen är blå och visas när man använder tangentbordet. Efter ett klick visas ingen ram, även om appen flyttar fokus i koden (`data-input` på `html`).
- Allt går att nå med tangentbordet. Tabellrader, flikar och sorterbara kolumner tar emot fokus. Piltangenterna flyttar mellan flikar.
- Dialoger håller kvar fokus medan de är öppna och lämnar tillbaka det när de stängs. Esc stänger dem.
- Vid sidbyte flyttas fokus till sidans rubrik och webbläsarens bakåtknapp fungerar.
- Färg är aldrig enda bäraren av information. Avvikelser har också text, till exempel "118 %" eller "minskad".
- Det som visas i en bild finns också i text: tidslinjens beroenden och risker i den utfällda raden, kopplingarnas värden på varje rad, kedjans risker i rutorna och periodernas tal i tabellen. Rutan som visas när man pekar visas också när man ger elementet fokus med tangentbordet.
- Inställningen för minskad rörelse respekteras helt.

Kontrollera med axe eller webbläsarens tillgänglighetsverktyg innan något nytt läggs till.

## Så använder du principerna

Ställ tre frågor innan något nytt läggs till:

1. Behöver det en ruta, eller räcker luft och en rubrik?
2. Betyder färgen en avvikelse? Om inte, gör det neutralt.
3. Kan det sägas med ord och siffror i stället för med en symbol?

## Källor

Avsnittet "Ord i gränssnittet" bygger delvis på reglerna i [unslop](https://github.com/heydamir/unslop) av Damir Sokolovsky, CC BY 4.0.
