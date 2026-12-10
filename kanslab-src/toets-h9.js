            /* =================================================================
               TOETS HOOFDSTUK 9 — vragen en onderdelen
               ================================================================= */
            const LEVELS = {
                "9.1": ["Laplace", "Vaste volgorde", "Volgorde maakt niet uit", "Kansverdeling", "Verwachtingswaarde"],
                "9.2": ["P(X = k)", "P(X ≤ k)", "Omzetten", "Tussen twee grenzen", "In woorden"],
                "9.3": ["Links van een grens", "Rechts van een grens", "Tussen twee grenzen", "In woorden", "Gemengd+"],
                "9.4": ["Grens links", "Grens rechts", "Onbekende μ", "Onbekende σ", "Normaal + binomiaal"]
            };
            const GEN = { "9.1": MOD91.generate, "9.2": MOD92.generate, "9.3": MOD93.generate, "9.4": MOD94.generate };
            const SECTION_NAME = { "9.1": "9.1 Toevalsvariabelen en verwachtingswaarde", "9.2": "9.2 Binomiale verdeling", "9.3": "9.3 Normale verdeling", "9.4": "9.4 Normale verdeling toepassen" };

            const CH = {
                id: "H9", title: "Hoofdstuk 9 Kansverdelingen", all: "H9 compleet",
                sections: ["9.1", "9.2", "9.3", "9.4"], LEVELS, GEN, SECTION_NAME,
                makeParts(section, P) {
                    const parts = [];
                    if (section === "9.1") {
                        if (P.tableSpec) {
                            if (P.xCheck) parts.push({ type: "xdef", label: "X is aantal …", skill: "9.1 Kansverdeling" });
                            parts.push({ type: "table", label: "Kansverdeling", skill: "9.1 Kansverdeling" });
                            if (P.type === "verwachting") parts.push({ type: "expect", label: P.isGame ? "E(W)" : "E(X)", skill: "9.1 Verwachtingswaarde" });
                        } else {
                            const sk = P.type === "laplace" ? "9.1 Laplace" : "9.1 Zonder terugleggen";
                            parts.push({ type: "calc91", label: "Berekening", skill: sk });
                            parts.push({ type: "frac", label: "Antwoord", skill: sk });
                        }
                    } else if (section === "9.2") {
                        if (P.xCheck) parts.push({ type: "xdef", label: "X is aantal …", skill: "9.2 X benoemen" });
                        parts.push({ type: "notation", label: "Kansnotatie", skill: "9.2 Kansnotatie" });
                        parts.push({ type: "params", label: "Parameters", skill: "9.2 Parameters n en p" });
                        parts.push({ type: "answer", label: "Antwoord", skill: "9.2 NumWorks & afronden" });
                    } else if (section === "9.3") {
                        parts.push({ type: "notation", label: "Kansnotatie", skill: "9.3 Kansnotatie" });
                        parts.push({ type: "params", label: "Parameters", skill: "9.3 Parameters μ en σ" });
                        parts.push({ type: "answer", label: "Antwoord", skill: "9.3 NumWorks & afronden" });
                    } else if (P.nextStage) {
                        // Normaal + binomiaal: onderdelen van deel 1 (P) en deel 2 (P.nextStage)
                        const P2 = P.nextStage;
                        parts.push({ type: "notation", label: "Deel 1 · kansnotatie", skill: "9.4 Normaal → kans p", P });
                        parts.push({ type: "params", label: "Deel 1 · μ en σ", skill: "9.4 Normaal → kans p", P });
                        parts.push({ type: "answer", label: "Deel 1 · kans p", skill: "9.4 Normaal → kans p", P });
                        parts.push({ type: "xdef", label: "Deel 2 · Y is aantal …", skill: "9.4 Binomiaal met p", P: P2 });
                        parts.push({ type: "notation", label: "Deel 2 · kansnotatie", skill: "9.4 Binomiaal met p", P: P2 });
                        parts.push({ type: "params", label: "Deel 2 · n en p", skill: "9.4 Binomiaal met p", P: P2 });
                        parts.push({ type: "answer", label: "Deel 2 · antwoord", skill: "9.4 Binomiaal met p", P: P2 });
                    } else {
                        parts.push({ type: "equation", label: "Kansvergelijking", skill: "9.4 Kansvergelijking" });
                        parts.push({ type: "params", label: "Parameters", skill: "9.4 Parameters μ en σ" });
                        parts.push({ type: "answer", label: "Antwoord", skill: "9.4 Oplossen & afronden" });
                    }
                    return parts;
                }
            };
