            const ADVICE = {
                "1.1 Formule opstellen": "FormuleLab 1.1, niveau 1 t/m 3: zoek het startgetal en de toename per 1 (richtingscoëfficiënt).",
                "1.1 Formule gebruiken": "FormuleLab 1.1, niveau 4 (Formule gebruiken): vul in en reken uit.",
                "1.1 Vergelijking oplossen": "FormuleLab 1.1, niveau 5: schrijf eerst de vergelijking op en los hem op met de balansmethode.",
                "1.2 Richtingscoëfficiënt": "FormuleLab 1.2, niveau 1: a = Δy / Δx.",
                "1.2 Lijn door twee punten": "FormuleLab 1.2, niveau 2 t/m 5: rc berekenen, een punt invullen en b uitrekenen.",
                "1.3 Interpoleren en extrapoleren": "FormuleLab 1.3, niveau 1 en 2: eerst de toename per 1, dan vanaf een bekende waarde verder tellen.",
                "1.3 Evenredigheid": "FormuleLab 1.3, niveau 3 t/m 5: is het quotiënt y / x of het product x · y constant?",
                "1.4 Lineair of niet": "FormuleLab 1.4, niveau 1: reken bij elk stuk van de tabel Δy / Δx uit.",
                "1.4 Model opstellen": "FormuleLab 1.4, niveau 2: een lineair model uit twee metingen.",
                "1.4 Model gebruiken": "FormuleLab 1.4, niveau 2: gebruik het model (invullen en uitrekenen).",
                "1.4 Geldigheid": "FormuleLab 1.4, niveau 3: los de grensvergelijking op en schrijf het domein op als 0 ≤ t ≤ …",
                "1.4 Twee modellen": "FormuleLab 1.4, niveau 4: stel de formules gelijk en kijk na het snijpunt naar de richtingscoëfficiënten.",
                "9.1 Laplace": "KansLab 9.1, niveau 1 (Laplace).",
                "9.1 Zonder terugleggen": "KansLab 9.1, niveau 2 en 3: breuken vermenigvuldigen en volgordes.",
                "9.1 Kansverdeling": "KansLab 9.1, niveau 4 (Kansverdeling): controleer dat de kansen samen 1 zijn.",
                "9.1 Verwachtingswaarde": "KansLab 9.1, niveau 5: E(X) = Σ x · P(X = x).",
                "9.2 X benoemen": "BinomiaalLab, kies 'Met verhaaltjes' en let op wat een succes is.",
                "9.2 Kansnotatie": "BinomiaalLab, niveau 3 (Omzetten) en niveau 5 (In woorden).",
                "9.2 Parameters n en p": "BinomiaalLab, stap 2 van de animatie (Binomiaal herkennen).",
                "9.2 NumWorks & afronden": "BinomiaalLab, stap 4 (NumWorks) en afronden op 3 decimalen.",
                "9.3 Kansnotatie": "NormaalLab, niveau 4 (In woorden) en maak steeds een schets.",
                "9.3 Parameters μ en σ": "NormaalLab, stap 2 van de animatie (Schets).",
                "9.3 NumWorks & afronden": "NormaalLab, stap 4 (NumWorks) en afronden op 3 decimalen.",
                "9.4 Kansvergelijking": "NormaalLab+, stap 3 (Vergelijking): let op links of rechts van de grens.",
                "9.4 Parameters μ en σ": "NormaalLab+, laat de onbekende leeg of zet er een ? in.",
                "9.4 Oplossen & afronden": "NormaalLab+, stap 4 (NumWorks & oplossen).",
                "9.4 Normaal → kans p": "NormaalLab+, niveau 6 (Normaal + binomiaal), deel 1.",
                "9.4 Binomiaal met p": "NormaalLab+, niveau 6 (Normaal + binomiaal), deel 2: gebruik p uit deel 1."
            };

            // Controlecode: verandert als iemand na het openen iets aanpast in het formulier
            const FIELDS = ["NAAM", "CODE", "ONDERDEEL", "SCORE", "RONDE1", "RONDE2", "VAARDIGHEDEN"];
            const normField = v => {
                let t = String(v == null ? "" : v).trim().replace(/\s+/g, " ").toUpperCase();
                if (/^-?[\d]+([.,]\d+)?$/.test(t)) t = String(parseFloat(t.replace(",", ".")));
                return t;
            };
            function controlCode(vals) {
                const str = "KL9|" + vals.map(normField).join("|") + "|v1";
                let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
                for (let i = 0; i < str.length; i++) {
                    const c = str.charCodeAt(i);
                    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
                    h2 = Math.imul(h2 ^ (c + i), 2246822519) >>> 0;
                }
                const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
                let out = "", x = (h1 ^ (h2 >>> 7)) >>> 0, y = h2;
                for (let i = 0; i < 6; i++) { out += A[(i < 3 ? x : y) % 32]; if (i < 3) x = Math.floor(x / 32); else y = Math.floor(y / 32); }
                return out;
            }
            const CODE_RE = /\s*\|\|\s*controlecode:\s*([A-Z0-9]{6})\s*$/i;
