# CADLab: leerpad 3D-ontwerpen met SolidCraft (concept)

Status: **concept, nog niets gebouwd.** Keuzes van de docent verwerkt (zie §11). Wacht op het nabouwen van tutorial 1 (volumes).

## 1. Context
- Vak: **informatica**, 5 havo/vwo. Leerlingen werken op **laptops**.
- Programma: **SolidCraft**, parametrisch 3D-CAD dat in de browser draait (solidcraft.io).
- Bron: de tutorials op het YouTube-kanaal **@solidcraftt** (Engelstalig).
- Einddoel: zelf een onderdeel ontwerpen en het **3D-printen**.
- Alles in het Nederlands, in dezelfde stijl en werkwijze als de wiskundelabs (één html per lab, werkt los, Tailwind via CDN, resultaten via Forms met controlecode naar het docentoverzicht).

## 2. Kernidee in één zin
Elke YouTube-tutorial wordt een **bouwkaart**: korte videofragmenten per stap, met na elke stap een **volumecontrole**. Daarna oefent de leerling met steeds minder steun, van nadoen tot zelf ontwerpen.

## 3. Onderwerpgericht in plaats van hoofdstukken: de vaardighedenkaart
Er is geen boek, dus geen hoofdstukvolgorde. Het leerpad is een **kaart van CAD-vaardigheden**. Elke tutorial "levert" een of meer vaardigheden. Een vaardigheid gaat open als de vaardigheden ervoor beheerst zijn.

| Tak | Vaardigheden (voorbeelden) |
|---|---|
| Schetsen | lijnen, rechthoek, cirkel, sketch dimension, constraints, volledig bepaalde schets |
| Vorm maken | extrude (join, cut, symmetric, taper), revolve, sweep, loft |
| Afwerken | fillet, chamfer, shell, hole |
| Hulpgeometrie | offset plane, construction lines, assen |
| Herhalen | pattern, mirror, parameters |
| Samenstellen | assemblies, joints |
| Communiceren | 2D-technische tekening, aanzichten, maatvoering |
| Maken | export STL, printeisen, slicen, printen |

**Besloten: vaste volgorde.** De tutorials staan in een vaste route. De kaart laat zien welke vaardigheden elke tutorial oplevert en hoe ver de leerling is. De leerling kiest niet zelf. Volgende tutorials zijn wel zichtbaar, maar gemarkeerd als "nog niet aan de beurt".

Op de startpagina (`cadKaart.html`) ziet de leerling de route, met per vaardigheid een status: open, bezig of **solid** (beheerst, ook bij een herhaalvraag later).

## 4. Vier fases per tutorial (vervangt de vijf niveaus)
De fases gaan niet over moeilijkheid, maar over **hoeveel steun** er is.

1. **Nadoen**: de bouwkaart met videofragmenten. Volume na elke stap.
2. **Namaken**: alleen een tekening met maten (en een draaibare 3D-weergave). Geen video. Hints pas op aanvraag (hintladder: tool, dan vlak, dan maat). Alleen het eindvolume.
3. **Aanpassen**: dezelfde part, met **andere parameters per leerling**, bijvoorbeeld taper 12° in plaats van 20°. Eerst voorspellen (groter of kleiner?), dan bouwen en het volume invullen.
4. **Ontwerpen en printen**: een eigen opdracht met eisen, past in de printer, voldoet aan de printeisen, en STL inleveren.

Fase 1 en 2 zijn per tutorial. Fase 3 per tutorial waar het kan. Fase 4 is het eindproject van een tak of van het hele leerpad.

## 5. Opbouw van één lab (`cadLabNN.html`)
Bovenin: titel, badge "Informatica · CAD · NN", versienummer, klas.

**Tab Nadoen**
- Per stap één kaart:
  - **Videofragment**: de YouTube-embed met start en eind. Hij speelt alleen dat stukje en stopt dan. Een knop speelt het opnieuw af.
  - **Wat je doet**: in het Nederlands, kort, met de getallen vet.
  - **Tool**: de naam zoals in SolidCraft (Engels), met een Nederlandse uitleg.
  - **Nieuw begrip**: kort uitgelegd, met een tooltip.
  - **Controle**: invulvak "Volume na deze stap (mm³)".
- **Besloten: doorgaan met een waarschuwing.** Na een fout volume mag de leerling toch verder. De stap wordt oranje ("volume klopt niet"). Dat komt ook in de resultaatcode, zodat de docent ziet waar het misging. Na drie foute pogingen verschijnt een hint uit de foutengalerij.
- Onderaan: de **foutengalerij** met de drie fouten die iedereen maakt bij deze tutorial.

**Tab Namaken**: de tekening, de 3D-weergave, de hintladder en alleen het eindvolume.

**Tab Aanpassen**: parameters per leerling, een voorspelvraag, het volume en een korte reflectie ("Welke maat hing van welke af?").

**Tab Begrippen**: kleine kennisvragen.
- Feature-volgordepuzzel: zet de stappen in de goede volgorde.
- "Wat gebeurt er als…?": bijvoorbeeld eerst shell en dan fillet.
- Schetspuzzel: is de schets volledig bepaald?

**Klaar**: een resultaatcode met een controlecode, voor Forms en het **eigen CAD-docentoverzicht** (`cadDocent.html`).

## 6. Nakijken via het volume
- SolidCraft geeft het volume van een body (Inspect). Een goed model heeft precies één volume. Een andere maat, een vergeten fillet of een verkeerde richting geeft een ander getal.
- **Tolerantie**: ±0,5% (afrondingen en weergave). Dit is nog na te gaan bij de eerste tutorial.
- **Volume na elke stap** laat zien wáár het misging, niet alleen dát.
- **Gerichte feedback** waar mogelijk. Een veelgemaakte fout heeft een eigen, bekend volume. Voorbeelden:
  - extrude in de verkeerde richting: hetzelfde volume, dus dat vangt de volgende stap af;
  - een vergeten join geeft twee bodies;
  - een straal ingevuld als diameter geeft precies ×4 of ×¼ bij een cilinder.

  Het lab herkent die getallen en zegt: "Heb je de straal en de diameter verwisseld?"
- **Fase 3 zonder spieken**: bij eenvoudige onderdelen rekent het lab het volume zelf uit met een formule. Een voorbeeld is een afgeknotte piramide voor de taper. Zo krijgt elke leerling eigen getallen. De docent controleert de formule één keer met SolidCraft. Waar een formule te ingewikkeld is, kiest het lab uit een vaste tabel met varianten die de docent heeft nagemeten.
- **Bijvangst voor wiskunde**: het volume van een afgeknotte piramide, de goniometrie van de taper (top = basis − 2 · h · tan α), cilinders en ringen.

## 7. Werkwijze per tutorial (pijplijn)
1. **Docent kiest een video** van het kanaal.
2. **Transcript ophalen**, bijvoorbeeld via NoteGPT (met tijdstempels) of via "Transcript weergeven" op YouTube.
3. **Claude maakt een bouwkaartvoorstel**: stappen, fragmenten, tools, begrippen, foutengalerij. Daarbij staat een **lijst controlevragen** over twijfels in het transcript. Automatische transcripten bevatten fouten, bijvoorbeeld "30 millimeters of jumper" (= diameter) of een maat die twee keer anders genoemd wordt.
4. **Docent bouwt het onderdeel één keer na** en levert aan:
   - de volumes na elke stap;
   - een screenshot van het eindresultaat (en eventueel een paar tussenstappen);
   - de antwoorden op de controlevragen;
   - eventueel een STL-export, voor de 3D-weergave in "Namaken".
5. **Claude bouwt het lab**. De docent test het, en daarna gaat het de klas in.
6. Na de eerste twee tutorials leggen we stap 3 vast als **skill** ("tutorial-naar-bouwkaart"). Dan gaat elke volgende video sneller.

## 8. Gegevens per lab (één blok in de code)
Elke tutorial is één beschrijving. De engine (gedeelde code) maakt er de pagina van. Een voorbeeld, nog met lege volumes:

```js
const LAB = {
  id: "01",
  titel: "Taper angle en offset plane",
  video: "0fw01gRK810",
  vaardigheden: ["extrude-taper", "offset-plane", "extrude-symmetric", "extrude-cut", "constraints"],
  stappen: [
    { van: "0:00", tot: "1:15", doe: "Voet: center rectangle op het Top plane, extrude **25 mm** omlaag met taper **20°**.",
      tool: "Extrude (Advanced → Taper angle)", begrip: "taper", volume: null },
    { van: "1:15", tot: "2:15", doe: "Staander: cirkel **Ø30** op het bovenvlak, extrude **155 − 42 = 113 mm**, Join.",
      tool: "Extrude", begrip: null, volume: null },
    { van: "2:15", tot: "3:45", doe: "Ring: cirkels **Ø100** en **Ø80** op het Front plane, middelpunt op **155 mm**, uitlijnen.",
      tool: "Sketch Dimension, constraints", begrip: "constraint", volume: null },
    { van: "3:45", tot: "4:30", doe: "Ring extruderen: Symmetric, **40 mm**, Join.",
      tool: "Extrude", begrip: "symmetric", volume: null },
    { van: "4:30", tot: "5:20", doe: "Offset plane op **155 mm**, cirkel **Ø30**, **42 mm** Cut.",
      tool: "Construct → Plane, Extrude", begrip: "offset plane", volume: null },
    { van: "5:20", tot: "7:10", doe: "Sleuf: cirkel **Ø25** plus rechthoek **18 × 40**, Cut (All).",
      tool: "Extrude", begrip: "cut", volume: null },
  ],
  fouten: [ /* volume → melding, bijv. straal/diameter verwisseld */ ],
  aanpassen: { /* parameters per leerling + formule of tabel */ },
};
```

## 9. 3D-printen (fase 4)
- **Printer**: Bambu Lab, bed **256 × 256 mm** (25 cm).
- **Checklist printeisen**:
  - past op het printbed (maximaal 256 × 256 mm; hoogte nog na te gaan per model);
  - wanddikte ≥ 1,2 mm;
  - overhang ≤ 45° of met support;
  - een plat grondvlak;
  - tolerantie bij passende delen ±0,2 mm.
- **Eerste opdracht**: tutorial 1 is ~205 mm hoog. Dat past op de printer, maar kost veel tijd en filament. Schaal het naar maximaal 100 mm hoog met parameters. Laat de leerling eerst de printtijd en het filament voorspellen in de slicer (Bambu Studio), op ware grootte en geschaald. Controleer ook of de ring zonder support kan.
- **Inleveren**: STL plus een screenshot plus een korte toelichting. Wat leveren leerlingen precies in, en waar? Dat is nog te bepalen.
- **Mogelijk eindproject**: een onderdeel voor de schooldrone (beschermring, houder of beugel).

## 10. Techniek
- Eén html per lab, gebouwd met `build.py` uit een gedeelde engine (`cad-engine.js`) plus `lab-NN.js`. Dat is hetzelfde patroon als de wiskundelabs.
- De YouTube IFrame Player API voor fragmenten. Er is geen eigen server nodig.
- Voortgang lokaal in de browser (localStorage). Resultaat via een code naar Forms, en dan naar een **eigen docentoverzicht `cadDocent.html`**: leerling × tutorial, per stap groen of oranje, met de stappen waar de klas het vaakst vastloopt. Het hergebruikt de ideeën van `docentLab.html`, maar staat los van wiskunde.
- Een 3D-weergave (fase 2) met three.js via CDN, die een STL inleest die de docent aanlevert.

## 11. Besluiten en open punten
Besloten (14 december 2026):
- **Vaste volgorde** van de tutorials.
- Bij een fout volume **doorgaan met een waarschuwing**, geen slot.
- **Eigen docentoverzicht** voor CAD (`cadDocent.html`).
- Printer: **Bambu Lab, bed 256 × 256 mm**.
- **Eerste tutorial**: Taper angle en offset plane (`0fw01gRK810`).
- Het project staat in een **eigen map**: `cadlab/`.

Nog open:
1. Welke tutorials komen daarna, en in welke volgorde? (Een voorstel volgt zodra de afspeellijst bekend is.)
2. Wat leveren leerlingen in bij fase 4, en waar (STL, 3MF, screenshot)?
3. Welk Bambu-model? Daarvan hangt de maximale printhoogte af.

## 12. Eerste tutorial: Taper angle en offset plane (`0fw01gRK810`)
Controlevragen bij het transcript, te beantwoorden bij het nabouwen:
1. **Voet**: het transcript zegt "8 × 60 mm". Met een taper van 20° over 25 mm loopt een kant van 8 mm dicht (tan 20° · 25 ≈ 9,1 mm per kant). Is het **80 × 60**?
2. **Offset plane**: eerst "150", daarna "155" mm. Welke is het?
3. "30 millimeters of jumper" betekent waarschijnlijk **Ø30**.
4. Begint de staander op het **bovenvlak** of het **ondervlak** van de voet?
5. Gaat de taper naar **binnen** of naar **buiten**?
