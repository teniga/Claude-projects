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
| `eLab.html` | Differentiëren met e-machten (ketting- en productregel). Dit is ook de **bron** van de engine: layout, animatiepodium en formatter. |
| `kansLab91.html` | §9.1: Laplace, zonder terugleggen, kansverdeling (tabel), verwachtingswaarde, spellen |
| `binomiaalLab.html` | §9.2: binomiale verdeling |
| `normaalLab.html` | §9.3: normale verdeling |
| `normaalToepassenLab.html` | §9.4: onbekende μ/σ, kansvergelijking, normaal + binomiaal (twee delen) |
| `wortelNLab.html` | §11.1: wortel-n-wet: som S, gemiddelde X̄, verschillende variabelen, kansen met S/X̄, steekproefgrootte n |
| `beslissenLab.html` | §11.2: hypothesen, overschrijdingskans (één waarneming en X̄), kritiek gebied (eenzijdig) |
| `zijdigLab.html` | §11.3: eenzijdig of tweezijdig, ½α, tweezijdig kritiek gebied (linker- en rechtergrens) |
| `binomToetsLab.html` | §11.4: binomiale toetsen: X en hypothesen over p, overschrijdingskans, tweezijdig, kritiek gebied met P(X ≥ g) ≤ α |
| `toetsH9.html` | Diagnostische toets H9 (§9.1 t/m §9.4), voor leerlingen |
| `toetsH11.html` | Diagnostische toets H11 (§11.1 t/m §11.4), voor leerlingen |
| `docentH9.html` | Klassenoverzicht, **alleen voor de docent** |

Elke html is één bestand dat los werkt. Tailwind en MathLive komen via een CDN.

## Bouwen
Bewerk nooit de html in de root. Bewerk de bronnen in `kanslab-src/` en bouw daarna opnieuw:
```
cd kanslab-src && python3 build.py
```
- `build.py` haalt delen uit `eLab.html` en plakt ze aan elkaar met `rep()`. `rep()` controleert hoe vaak een ankertekst voorkomt; als een anker niet klopt, stopt de build met een melding.
  - Let op: de formatter in `eLab.html` bevat onzichtbare tekens (``), en sommige ankers ook.
- `stats.js` is de gedeelde rekenkern:
  - de parser voor `P(...)`, `E(X)`, binompdf/binomcdf/normcdf/normcdfrange/invnorm/binomial;
  - de controles (notatie, stappen, afronding, "X is aantal …" met tolerantie voor typfouten);
  - de tabel- en breukhulpjes;
  - de **nagebootste NumWorks-schermen** (Kansrekenen-app: parameterscherm, rekenscherm, grafiek, μ/σ onder de grafiek).
- `app-*.js` zijn de modules per paragraaf. Elke module heeft de interface `APP`: `generate`, `parseCustom`, `renderStep`, `checkStep`, `maxUnlocked`, `lockHint`, `categories`, `EXAMPLES` enzovoort. De lab-configuratie staat in `APPS` in `build.py`.
- `toets.js` bevat de logica van de toets. `shared-toets.js` bevat `ADVICE` (de vaardigheden met oefenadvies) en de controlecode. Die gebruikt zowel de toets als het docentoverzicht.
- `docent.js` is het klassenoverzicht.

### Toets H11 (`toetsH11.html`)
- Wordt gebouwd uit `toets.js` (gedeeld met H9) plus `toets-h11.js`. `build.py` (`toets_js_h11`) haalt het H9-deel (LEVELS, GEN, SECTION_NAME, makeQuestion) uit `toets.js` en zet het H11-deel ervoor in de plaats, met een paar `rep()`-haakjes voor de nieuwe onderdelen. Wijzigingen in `toets.js` (bijv. Forms of de verbeterronde) komen dus vanzelf ook in H11.
- Nieuwe soorten onderdelen: `form` (een invulrij uit de labs: X, hypothesen, wortel-n-wet, E en σ, n, besluit en conclusie), `eqH11` (vergelijking voor g), `ineq` (P(X ≥ g) ≤ α) en `gval` (g bij de binomiale toets).
- De vaardigheden (11.1 Wortel-n-wet, 11.2 Hypothesen, …) en het advies staan in `toets-h11.js` (`Object.assign(ADVICE, …)`). De controlecode en de Forms-link zijn dezelfde als bij H9 (één formulier per klas).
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
- Totaaloverzicht over alle hoofdstukken, automatisch inlezen en de accountnaam tonen (zie hieronder).

## Docentoverzicht (`docentH9.html`)
- De docent kopieert de Forms-antwoorden uit Excel (Ctrl+A, Ctrl+C) en plakt ze.
  - Het inlezen negeert regeleinden. Een inzending wordt herkend aan de cel met de controlecode of aan de vaardighedencel, ook bij oude inzendingen zonder code.
- Het overzicht toont:
  - een kleurenoverzicht leerling × vaardigheid (groen ≥ 80, oranje 50–80, rood < 50, grijs = niet getoetst) met klasgemiddelde;
  - de 3 zwakste vaardigheden, de controle (✓ / ✗ / ? = geen code) en details plus advies per leerling;
  - filters op toetscode en onderdeel, zoeken, "alleen laatste inzending";
  - **"per leerling samenvoegen"** (standaard aan, op e-mailadres; per vaardigheid de meest recente uitslag, score als Ø van de vaardigheden).
- De gegevens blijven alleen in de browser (localStorage).

## Plannen voor later (met de docent besproken, nog niet gebouwd)
0. **Docentmodule**: wordt in een aparte chat gemaakt. `toetsH11.html` is klaar; de H11-vaardigheden staan in `toets-h11.js`.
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
