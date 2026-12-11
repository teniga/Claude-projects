# Overdracht: oefenlabs, diagnostische toets en docentoverzicht (wiskunde, 5 vwo)

Lees dit eerst als je verder bouwt, bijvoorbeeld aan een nieuw hoofdstuk.

## Context
- Docent wiskunde, 5 vwo. Methode **Getal & Ruimte, 13e editie**. Rekenmachine: **NumWorks**.
- Alles is **Nederlandstalig**: teksten, meldingen en uitleg.
- De leerlingen gebruiken de labs in de klas, ook op iPads. Ze zijn er erg enthousiast over.
- Werkwijze van de docent: **eerst overleggen en het voorstel laten bevestigen, pas daarna bouwen.** Kleine fixes die de docent zelf meldt, mogen direct.

## Bestanden (in de root van de repo)
| Bestand | Inhoud |
|---|---|
| `eLab.html` | Losse oefenapp: differentiëren met e-machten (ketting- en productregel). Wordt sinds v1.7.2 **niet** meer door `build.py` gebruikt en mag dus vrij aangepast worden. |
| `kansLab91.html` | §9.1: Laplace, zonder terugleggen, kansverdeling (tabel), verwachtingswaarde, spellen |
| `binomiaalLab92.html` | §9.2: binomiale verdeling |
| `normaalLab93.html` | §9.3: normale verdeling |
| `normaalToepassenLab94.html` | §9.4: onbekende μ/σ, kansvergelijking, normaal + binomiaal (twee delen) |
| `wortelNLab111.html` | §11.1: wortel-n-wet: som S, gemiddelde X̄, verschillende variabelen, kansen met S/X̄, steekproefgrootte n |
| `beslissenLab112.html` | §11.2: hypothesen, overschrijdingskans (één waarneming en X̄), kritiek gebied (eenzijdig) |
| `zijdigLab113.html` | §11.3: eenzijdig of tweezijdig, ½α, tweezijdig kritiek gebied (linker- en rechtergrens) |
| `binomToetsLab114.html` | §11.4: binomiale toetsen: X en hypothesen over p, overschrijdingskans, tweezijdig, kritiek gebied met P(X ≥ g) ≤ α |
| `toetsH9.html` | Diagnostische toets H9 (§9.1 t/m §9.4), voor leerlingen |
| `toetsH11.html` | Diagnostische toets H11 (§11.1 t/m §11.4), voor leerlingen |
| `docentH9.html` | Klassenoverzicht, **alleen voor de docent** |
| `lineairLab11.html` | H1 4 vwo, §1.1: lineaire formules (opstellen, tabel, grafiek, invullen, vergelijking) |
| `lijnLab12.html` | H1 4 vwo, §1.2: een lijn door twee gegeven punten |
| `evenredigLab13.html` | H1 4 vwo, §1.3: interpoleren, extrapoleren en evenredigheid |
| `modelLab14.html` | H1 4 vwo, §1.4: wiskundige modellen |
| `toetsH1.html` | Diagnostische toets H1 |
| `docentLab.html` | Docentoverzicht alle hoofdstukken en klassen (`docentH9.html` is dezelfde pagina, voor oude links) |

Elke html is één bestand dat los werkt. Tailwind en MathLive komen via een CDN.

## H1 Formules en grafieken (4 vwo, wiskunde A) — in aanbouw
- **Geen verwijzing naar de methode** in H1: geen naam of editie van het boek, geen opgavenummers, alle contexten zelf verzonnen. De badge is "4 vwo · 1.x …".
- Klaar: `evenredigLab13.html` (§1.3): interpoleren, extrapoleren (eerst `a = …` als toename per 1, dan de waarde; de formule-route mag ook), recht evenredig (`a = y/x`, `y = a·x`), omgekeerd evenredig (`a = x·y`, `y = a/x`) en "Welk verband?" (recht, omgekeerd of lineair).
- Klaar: `lijnLab12.html` (§1.2): rc = Δy/Δx, lijn door twee punten, twee punten uit een grafiek, een tabel (kies zelf twee kolommen), en een evenwijdige lijn. Eén stap per regel: `a = …` (of `rc = …`), punt invullen (`5 = 2 · 2 + b`), `b = …`, formule. Animatiestap 3 gaat pas open na `b = …`.
- Klaar: `lineairLab11.html` (§1.1 Lineaire formules), met vijf niveaus:
  1. formule opstellen bij een beschrijving of verhaal;
  2. formule bij een tabel;
  3. formule bij een grafiek (roosterpunten);
  4. formule gebruiken (invullen);
  5. vergelijking oplossen (balansmethode of de NumWorks-snijpunt).
- Klaar: `modelLab14.html` (§1.4): lineair of niet (tabel met ongelijke stappen; per stuk `a = (… − …) / (… − …) = …`, conclusie typen: `niet lineair` of formule), model opstellen en gebruiken, geldigheid (vergelijking, dan `0 ≤ t ≤ …`), twee modellen (gelijkstellen, dan A of B typen; kaal: snijpunt met y).
- Klaar: `toetsH1.html` (vaardigheden 1.1 … 1.4, zie `toets-h1.js`). Elk onderdeel heeft een eigen `check` die de nakijkregels van de labs gebruikt; feedback laat zinnen met een formule of getal weg (`h1Msg`), zodat het antwoord niet uitlekt.
- Rekenkern H1: `lin.js` (komt na `stats.js`, via `"core"` in `APPS`). Daarin:
  - formules nakijken: `checkFormulaLine`, `checkSubstLine`, `checkEquationLine`, `linParamSpec`;
  - getallen: breuk én kommagetal goed; een afgeronde breuk (0,67 voor 2/3) is niet goed;
  - het assenstelsel `linGraph` / `graphHtml` (letters in svg-tekst als entiteit, anders verandert de tekstopmaak ze);
  - de nagebootste **Grafieken-app** `nwGrapher` (Uitdrukkingen, Grafiek met Berekenen → Snijpunt, Tabel).
- Didactiek H1:
  - bij een formule opstellen eerst "startgetal = …" en "rc = …" (rij "Eerst"), dan de formule;
  - bij een vergelijking eerst de vergelijking zonder antwoord, dan oplossen;
  - de letters uit de opgave zijn verplicht (op de NumWorks x);
  - stappen in het animatiescherm blijven op slot tot de leerling dat deel heeft gedaan.
- Haakjes in de engine (alleen actief als een module ze zet, H9 merkt er niets van):
  - `paramSpec.first` (parameters vóór de eerste stap);
  - `APP.animPos(q)` (positie van het animatiescherm);
  - `APP.stepLabels(P)` (namen van de 4 stappen per opgave);
  - `"kaal_text"` in `APPS`.

## Bouwen
- **Versienummer**: `VERSION` en `VERSION_DATE` bovenaan `build.py`. Dat nummer staat rechtsboven in elke pagina en als `<meta name="version">`. **Verhoog het bij elke wijziging** (de docent controleert er de upload mee). Patch (1.2.x) voor een kleine fix, minor (1.x.0) voor een nieuw lab of nieuwe functie.
Bewerk nooit de html in de root. Bewerk de bronnen in `kanslab-src/` en bouw daarna opnieuw:
```
cd kanslab-src && python3 build.py
```
- `build.py` haalt delen uit `kanslab-src/basisLab.html` en plakt ze aan elkaar met `rep()`. `rep()` controleert hoe vaak een ankertekst voorkomt; als een anker niet klopt, stopt de build met een melding.
  - Let op: de formatter in `basisLab.html` bevat onzichtbare tekens (``), en sommige ankers ook.
- **`basisLab.html`** (in `kanslab-src/`) is een kopie van eLab **zonder wiskunde**: de layout en achtergrond, de stappenbalk, het animatiepodium, het vergrootglas, het schermtoetsenbord, de oefen- en verkenmodus en het eindoverzicht. Het bestand opent los in de browser als een lege lab met voorbeeldopgaven ("Hier komt opgave …").
  - De plekken voor de wiskunde zijn gemarkeerd met **HIER INVULLEN**: sectie 3 (opgaven, `generatePracticeProblem`, `checkStudentStep`) en sectie 5 (`parseCustomProblem`).
  - Een nieuwe lab maak je normaal níet door dit bestand te kopiëren, maar met een `app-*.js` plus een regel in `APPS` (zie hierboven): `build.py` zet de motor uit `basisLab.html` er dan omheen.
  - Pas je de layout aan in `basisLab.html`, dan veranderen na `python3 build.py` alle labs mee. Ankerteksten die `build.py` vervangt (titel, `§`-logo, `Klas · paragraaf`, sectiekoppen, enzovoort) moeten dan blijven bestaan.
- `stats.js` is de gedeelde rekenkern:
  - de parser voor `P(...)`, `E(X)`, binompdf/binomcdf/normcdf/normcdfrange/invnorm/binomial;
  - de controles (notatie, stappen, afronding, "X is aantal …" met tolerantie voor typfouten);
  - de tabel- en breukhulpjes;
  - de **nagebootste NumWorks-schermen** (Kansrekenen-app: parameterscherm, rekenscherm, grafiek, μ/σ onder de grafiek).
- `app-*.js` zijn de modules per paragraaf. Elke module heeft de interface `APP`: `generate`, `parseCustom`, `renderStep`, `checkStep`, `maxUnlocked`, `lockHint`, `categories`, `EXAMPLES` enzovoort. De lab-configuratie staat in `APPS` in `build.py`.
- `toets.js` bevat de logica van de toets. `shared-toets.js` bevat `ADVICE` (de vaardigheden met oefenadvies) en de controlecode. Die gebruikt zowel de toets als het docentoverzicht.
- `docent.js` is het klassenoverzicht.

### Toets H11 (`toetsH11.html`)
- Wordt gebouwd uit `toets.js` (algemeen) plus `toets-h11.js` (`const CH`, zie "Toetsmodule voor meerdere hoofdstukken"). De eigen onderdelen gaan via de haakjes van `CH`: `isBlank`, `filled`, `checkPart`, `modelAnswer`, `editor`, `own` en `needNw`. Na de merge met H1 getest: dezelfde toetscode geeft dezelfde vragen en dezelfde feedback als vóór de ombouw.
- Nieuwe soorten onderdelen: `form` (een invulrij uit de labs: X, hypothesen, wortel-n-wet, E en σ, n, besluit en conclusie), `eqH11` (vergelijking voor g), `ineq` (P(X ≥ g) ≤ α) en `gval` (g bij de binomiale toets).
- De vaardigheden (11.1 Wortel-n-wet, 11.2 Hypothesen, …) en het advies staan in `ADVICE` in `shared-toets.js` (zodat ook het docentoverzicht ze kent). De controlecode en de Forms-link zijn dezelfde als bij H9 (één formulier per klas).
- Invulrijen kunnen `modelHtml` hebben: de uitwerking die de toets na ronde 2 laat zien. Feedback in de toets wordt ingekort zodat het antwoord niet wordt voorgezegd (`sanitizeH11`).

### Uitbreidingen voor H11 (Toetsen)
- **Invulrijen ("forms")** in `engine-forms.js` (wordt door `build.py` in de engine geplakt). Een opgave kan `P.forms` hebben: rijen met tekstvakjes en keuzeknoppen, bijv. "X is het aantal …", H₀/H₁/α, het besluit en de conclusie.
  - `phase: "pre"` komt vóór de formulestappen, `phase: "post"` na het goede antwoord (dan is de opgave pas klaar na de laatste rij).
  - `P.noFormula`: de opgave bestaat alleen uit rijen (bijv. alleen hypothesen opstellen).
  - Elke rij heeft `check(vals) → { status: "ok" | "typo" | "wrong", msg }`, `summaryHtml`, `askMsg` (de vervolgopdracht die na een goede rij verschijnt) en `animStep`.
  - `P.paramsKnownAfter = "wn"`: tussenstappen en uitleg verbergen μ/σ tot die rij is ingevuld.
  - De renderers krijgen `ctx.formsDone` (in de verkenmodus `null` = alles tonen) en `ctx.solved`.
  - Oude labs merken er niets van: zonder `P.forms` doet de code niets.
- **Parser**: `X̄` (`\overline{X}`) en `S` mogen nu binnen `P( … )` staan.
- **`shared-h11.js`**: gedeelde code voor de H11-labs. De build-sleutel `"shared"` in `APPS` plakt zo'n bestand na `stats.js`. Erin staan:
  - `h11Num` (komma, %, breuken en √, bijv. 12/√36) en `h11Match`;
  - `hypForm` (H₀/H₁/α, met `valTxt` voor een breuk als 1/6), `decisionForm` (overschrijdingskans, ook ½α), `kgDecisionForm` (kritiek gebied), `conclusionOptions` (inclusief de denkfout "het is aangetoond");
  - `wnParamSpec` (μ en σ met de wortel-n-wet, met gerichte foutmeldingen);
  - `NT_STORIES`, `buildNormToets`, `generateNormToets`, `buildHypOnly` en de renderers voor de normale toets (§11.2, §11.3).
- §11.4 (`app-binomtoets.js`) heeft een eigen stapcontrole voor het kritieke gebied: eerst de ongelijkheid `P(X ≥ g) ≤ α`, dan n en p, dan eventueel tussenstappen `P(X ≥ k) ≈ …`, en tot slot `g = …`.
- Didactische keuzes H11 (met de docent afgesproken):
  - notatie `P(X̄ ≥ 503) ≈ …`, met "onder H₀" erboven;
  - beide methodes: overschrijdingskans én kritiek gebied;
  - NumWorks Kansrekenen-app;
  - **wortel-n-wet eerst opschrijven** (wens docent): bij elke opgave met X̄ of S vult de leerling eerst een rij `E(X̄) = …  σ(X̄) = …` in (`wnForm` in `shared-h11.js`), pas daarna de NumWorks. Tot dan staat σ(X̄) nergens in beeld;
  - de conclusie altijd in de context, en nooit "aangetoond" bij niet verwerpen.

## Didactische wensen van de docent (belangrijk)
- Notatie is **altijd** `P(X = …)` / `P(X ≤ …)` enz. De leerling schrijft eerst de notatie **zonder antwoord**, en zet die daarna om naar de NumWorks-vorm met ≤ of ≥. Bij de normale verdeling geldt alleen ≤/≥ als goed.
- Volgorde van de stappen:
  1. notatie;
  2. "X is aantal …" (bij verhaaltjes; typfouten benoemen, niet fout rekenen);
  3. `n = … p = …` of `μ = … σ = …` invullen;
  4. de NumWorks-schermen;
  5. het antwoord.
- Animatiestappen zitten **op slot** tot de leerling dat deel zelf gedaan heeft. Met de knop "Toch laten zien (hulp)" ziet de leerling alles; in de samenvatting staat dan "met hulp".
- Laat **nooit** vooraf het antwoord zien. Tijdens het oefenen staat alleen het parameterscherm in beeld. Het volledige rekenscherm verschijnt pas nadat de leerling zelf een waarde heeft ingevuld.
- Aan het eind staat het blok **"Zo staat het in je schrift"**, met "binomiaal/normaal verdeeld met …".
- Onbekende μ/σ: in de NumWorks laat je dat veld **leeg**; de waarde staat onder de grafiek.
- Bereiken zijn minstens 3 staven breed. Grenzen liggen minstens 2 uit elkaar.
- Na de laatste goede stap en bij een nieuwe vraag gaat het **toetsenbord van de iPad dicht**.
- Bij §9.1 zijn een breuk én een kommagetal allebei goed. Er staat geen kansboom bij, maar breuken vermenigvuldigen mag wel. Spellen werken met W = uitbetaling − inzet.
- §9.1 "volgorde maakt niet uit" kent twee routes, en beide zijn goed (ook in de toets):
  1. **Hoofdroute** (animatie en schrift): aantal volgordes als combinatiegetal × breuken, bijv. (3 boven 1) · 5/8 · 4/7 · 3/6. Een gewoon getal 3, (3 boven 2) en binomial(3,1) zijn ook goed.
  2. **Laplace met combinaties**: (5 boven 2) · (3 boven 1) / (8 boven 3).
  - "n boven k" voer je in met de knop ( n k ) (`\binom`); een pmatrix wordt ook herkend.
  - Gerichte meldingen bij veelgemaakte fouten:
    - de noemer vergeten;
    - de volgordes er dubbel in;
    - de getallen omgedraaid;
    - de volgordes vergeten.
- Een leerling kiest zelf: kale opgaven of verhaaltjes.

## Diagnostische toets (`toetsH9.html`)
- Instellingen: naam, onderdeel (H9 compleet of één paragraaf), vast aantal vragen of op tijd, en een **toetscode** (dezelfde getallen voor iedereen, via een zaadje) of willekeurig.
- Verloop:
  1. Ronde 1 zonder feedback.
  2. Feedback per onderdeel, zonder het antwoord.
  3. Ronde 2: verbeteren (een verbeterd onderdeel telt voor ¾ punt).
  4. Scoreoverzicht per vaardigheid, met advies.
  5. Afdrukken of pdf.
- Knop **"Resultaat insturen naar docent"**: opent een **vooraf ingevulde Microsoft Forms-link**. Die staat als `FORMS_URL` in `toets.js`, met de velden NAAM, CODE, ONDERDEEL, SCORE, RONDE1, RONDE2, VAARDIGHEDEN.
  - De leerling klikt zelf op Verzenden.
  - Formulier: "H9 D-toets resultaten". Alleen voor de eigen school, met "Naam opnemen" aan.
- **Controlecode**: aan het eind van VAARDIGHEDEN staat `|| controlecode: XXXXXX`, een hash over alle velden. Forms kan vakken niet vergrendelen; zo is achteraf zichtbaar of er iets is aangepast. Niet waterdicht, maar het werkt goed als afschrikking.
- **Schermtoetsenbord**: elk formuleveld heeft een knop "⌨ Toetsenbord" (MathLive). De pagina krijgt onderaan ruimte zodat niets achter het toetsenbord verdwijnt. Bij een andere vraag of een ander scherm klapt het toetsenbord in. Gewone invulvakjes gebruiken het eigen toetsenbord van de iPad.
- **Verbeterronde (na ronde 1)**:
  - vragen die helemaal goed zijn: lichtgroen en ingeklapt;
  - vragen met fouten: lichtrood, met per onderdeel rood "verbeter dit" en na een wijziging blauw "aangepast";
  - een vaste balk onderaan met genummerde knoppen per vraag (groen ✓ / rood ✗ / blauw ✎) en de knop **"Volgende om te verbeteren →"**, die naar het volgende foute vakje springt en het selecteert.
- Let op: als je de toetsgeneratie verandert, geven bestaande toetscodes andere vragen.

## Wensenlijst toetsmodule (verzameld na lessen in de klas)
Gedaan:
- Insturen via Forms, met controlecode.
- Leerlingvriendelijke tekst bij de toetscode.
- Schermtoetsenbord altijd te openen.
- Kleuren en navigatie in de verbeterronde.

Nog open, voor ideeën en nieuwe hoofdstukken:
- Hetzelfde kleursysteem en dezelfde navigatiebalk ook in ronde 1 (bijv. de knoppen per vraag grijs = leeg, blauw = ingevuld).
- Docentmodus (wat erin moet, beslist de docent nog).
- Automatisch inlezen en de accountnaam tonen (zie hieronder).
- Leerpad: de keuze in het hoofdmenu (gemaakt door een collega) valt buiten deze repo.

## Toetsmodule voor meerdere hoofdstukken
- `toets.js` is algemeen. Per hoofdstuk een bestand met `const CH = { id, title, all, sections, LEVELS, GEN, SECTION_NAME, makeParts(section, P) }`: `toets-h9.js`, `toets-h1.js`, `toets-h11.js`. In `build.py` staat de lijst `TOETSEN` (bestand, modules, kern, keuzes, standaard aantal vragen).
- Een onderdeel mag eigen `check(value) → {ok, msg}`, `model` (uitwerking, html) en `tb` (knoppen) hebben; type `line` = één formuleveld.
- Nieuw hoofdstuk: labs als module in `module_wrappers` (exporteer de nakijkfuncties), een `toets-hX.js`, een regel in `TOETSEN`, de vaardigheden ("X.1 …") in `ADVICE` (`shared-toets.js`) en korte namen in `SHORT` (`docent.js`). Het docentoverzicht herkent het hoofdstuk aan het getal vóór de punt.
- **Klas**: verplicht. Staat in de link (`toetsH1.html?klas=4V1`, dan vergrendeld) of de leerling typt hem. Hij gaat mee als begin van ONDERDEEL (`klas 4V1 · H1 compleet · 12 vragen`), dus het huidige formulier werkt zonder aanpassing; de controlecode dekt hem.
- **Forms per klas**: in `toets.js` staat `KLAS_FORMS` (klas → vooraf ingevulde link). Een klas zonder eigen link gebruikt `FORMS_URL`. In een eigen formulier mogen ook de velden `KLAS` en `HOOFDSTUK` staan.
- H9-toetscodes geven na de ombouw nog precies dezelfde vragen (getest).

## Docentoverzicht (`docentLab.html`, voorheen `docentH9.html`)
- Filters op **klas** en **hoofdstuk**. Zonder hoofdstuk: per leerling een kolom per hoofdstuk (Ø van de vaardigheden). Met hoofdstuk: de vaardigheden van dat hoofdstuk, gegroepeerd per paragraaf.
- De docent kopieert de Forms-antwoorden uit Excel (Ctrl+A, Ctrl+C) en plakt ze.
  - Het inlezen negeert regeleinden. Een inzending wordt herkend aan de cel met de controlecode of aan de vaardighedencel, ook bij oude inzendingen zonder code.
- Het overzicht toont:
  - een kleurenoverzicht leerling × vaardigheid (groen ≥ 80, oranje 50–80, rood < 50, grijs = niet getoetst) met klasgemiddelde;
  - de 3 zwakste vaardigheden, de controle (✓ / ✗ / ? = geen code) en details plus advies per leerling;
  - filters op toetscode en onderdeel, zoeken, "alleen laatste inzending";
  - **"per leerling samenvoegen"** (standaard aan, op e-mailadres; per vaardigheid de meest recente uitslag, score als Ø van de vaardigheden).
- De gegevens blijven alleen in de browser (localStorage).

## Plannen voor later (met de docent besproken, nog niet gebouwd)
0. **Docentmodule**: `docentLab.html` toont H1, H9 en H11 per klas (zie hierboven).
1. **Nieuw hoofdstuk** (H10 enz.): dezelfde opzet met labs per paragraaf en een toets. Vaardigheden beginnen met het paragraafnummer (bijv. "10.2 …") en komen in `ADVICE`.
2. **Totaaloverzicht over alle hoofdstukken**:
   - één Forms-formulier voor alle toetsen;
   - één docentbestand (bijv. `docentLab.html`) met leerling × hoofdstuk, doorklikken naar de vaardigheden, een leerlingkaart (afdrukbaar), groei tussen eerste en laatste poging, en de zwakste vaardigheden per klas over het jaar.
3. **Automatisch inlezen** van de Forms-resultaten, zonder kopiëren en plakken.
4. In het overzicht de **accountnaam** uit Forms tonen in plaats van de getypte naam.
5. **Docentmodus**: de docent denkt nog na over wat erin moet.

## Testen
- Er zijn geen testbestanden in de repo. Er is getest met Playwright (Chromium is voorgeïnstalleerd), met een kleine harness die de html laadt en MathLive/Tailwind lokaal aanbiedt:
  - de functies van `APP` aanroepen met goede en foute invoer;
  - de UI doorklikken;
  - screenshots bekijken, ook op telefoonbreedte.
- Doe na elke wijziging een snelle regressietest van alle labs en de toets.
