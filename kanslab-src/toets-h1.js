            /* =================================================================
               TOETS HOOFDSTUK 1 — FORMULES EN GRAFIEKEN (4 vwo, wiskunde A)
               Vragen komen uit de labs 1.1 t/m 1.4; elk onderdeel heeft een
               eigen check (alleen de eindregel, zonder het antwoord te verklappen)
               ================================================================= */
            const TB_LIN = [["\\frac{#?}{#?}", "Breuk a/b"], ["\\cdot", "·"], ["\\left(#?\\right)", "( )"], ["=", "="]];
            const TB_DOM = TB_LIN.concat([["\\le", "≤"]]);
            const TB_CHECK = TB_LIN.concat([["\\text{niet lineair}", "niet lineair"]]);
            const TB_PICK = [["\\text{A}", "A"], ["\\text{B}", "B"]];

            // Feedback zonder het antwoord: zinnen met een formule of een getal vallen weg (behalve 'Rond af op …')
            function h1Msg(msg, generic) {
                const t = String(msg || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
                const keep = t.split(/(?<=[.!?])\s+/).filter(z => z && !/[=≈≤…]/.test(z) && (!/\d/.test(z) || /^Rond af op \d+ decima/.test(z)));
                return keep.length ? keep.join(" ") : generic;
            }
            const RES_OK = { ok: true, msg: "" };
            const solvedOk = (r, generic) => r.status === "solved" ? RES_OK : { ok: false, msg: h1Msg(r.msg, generic) };
            const stepOk = (r, generic) => (r.status === "step" || r.status === "solved") ? RES_OK : { ok: false, msg: h1Msg(r.msg, generic) };
            // Alleen een getal ingevuld? Dan zetten we de letter er zelf voor.
            const withLhs = (v, letter) => /=|\\approx|≈|\\le|\\text/.test(String(v)) ? String(v) : `${letter}=${v}`;
            const ivLatex = P => P.dys.map((d, i) => ({ latex: `a=\\frac{${fmtLatex(d)}}{${fmtLatex(P.dxs[i])}}` }));

            function h1Parts(section, P) {
                const parts = [];
                const yv = P.yv, xv = P.xv;
                if (section === "1.1") {
                    if (P.type === "subst") parts.push({ type: "line", label: "Antwoord", skill: "1.1 Formule gebruiken", tb: TB_LIN, model: P.ansHtml,
                        check: v => solvedOk(checkSubstLine(withLhs(v, yv), P), `Vul de gegeven waarde in de formule in en reken ${yv} uit.`) });
                    else if (P.type === "solve") {
                        parts.push({ type: "line", label: "Vergelijking", skill: "1.1 Vergelijking oplossen", tb: TB_LIN, model: P.eqHtml,
                            check: v => stepOk(checkEquationLine(v, P, { steps: [] }), `Vul de gegeven waarde van ${yv} in de formule in. Dan krijg je een vergelijking met ${xv}.`) });
                        parts.push({ type: "line", label: "Oplossing", skill: "1.1 Vergelijking oplossen", tb: TB_LIN, model: `${vHtml(xv)} = ${fmt(P.solution)}`,
                            check: v => solvedOk(checkEquationLine(withLhs(v, xv), P, { steps: [{ latex: "vergelijking" }] }), "De oplossing klopt niet.") });
                    } else parts.push({ type: "line", label: "Formule", skill: "1.1 Formule opstellen", tb: TB_LIN, model: P.formulaHtml,
                        check: v => solvedOk(checkFormulaLine(v, P), `De formule klopt niet. Controleer het startgetal en de richtingscoëfficiënt.`) });
                } else if (section === "1.2") {
                    const rcPart = { type: "line", label: "Richtingscoëfficiënt", skill: "1.2 Richtingscoëfficiënt", tb: TB_LIN, model: `a = ${numHtml(P.a)}`,
                        check: v => solvedOk(checkTwoPointLine(withLhs(v, "a"), Object.assign({}, P, { rcOnly: true, fromLine: false }), { steps: [] }), "De richtingscoëfficiënt klopt niet.") };
                    const fPart = { type: "line", label: "Formule", skill: "1.2 Lijn door twee punten", tb: TB_LIN, model: P.formulaHtml,
                        check: v => solvedOk(checkTwoPointLine(v, Object.assign({}, P, { needRc: false, rcOnly: false }), { steps: [] }), "De formule klopt niet. Controleer de richtingscoëfficiënt en b.") };
                    if (P.type === "rc") parts.push(rcPart);
                    else if (P.type === "par") parts.push(fPart);
                    else parts.push(rcPart, fPart);
                } else if (section === "1.3") {
                    if (P.type === "interp" || P.type === "extrap") parts.push({ type: "line", label: "Antwoord", skill: "1.3 Interpoleren en extrapoleren", tb: TB_LIN, model: P.ansHtml,
                        check: v => solvedOk(MOD13.checkInterp(v, P, { steps: [{ latex: "a=1" }] }), "Het antwoord klopt niet. Bereken eerst de toename per 1.") });
                    else parts.push({ type: "line", label: "Formule", skill: "1.3 Evenredigheid", tb: TB_LIN, model: P.formulaHtml,
                        check: v => solvedOk(MOD13.checkEven(v, P, { steps: [{ latex: "a=1" }] }), "De formule klopt niet. Kijk of het quotiënt of het product constant is.") });
                } else {
                    if (P.type === "check") parts.push({ type: "line", label: "Conclusie", skill: "1.4 Lineair of niet", tb: TB_CHECK, model: P.linear ? P.formulaHtml : "niet lineair",
                        check: v => solvedOk(MOD14.checkLinTable(v, P, { steps: ivLatex(P) }), "Dit klopt niet. Reken bij elk stuk van de tabel Δy / Δx uit.") });
                    else if (P.type === "model") {
                        parts.push({ type: "line", label: "Formule", skill: "1.4 Model opstellen", tb: TB_LIN, model: P.formulaHtml,
                            check: v => solvedOk(checkTwoPointLine(v, Object.assign({}, P, { needRc: false }), { steps: [] }), "Het model klopt niet. Controleer de richtingscoëfficiënt en b.") });
                        parts.push({ type: "line", label: "Antwoord", skill: "1.4 Model gebruiken", tb: TB_LIN, model: P.substHtml,
                            check: v => solvedOk(checkSubstLine(withLhs(v, yv), P), "Het antwoord klopt niet. Vul de gegeven waarde in het model in.") });
                    } else if (P.type === "dom") {
                        parts.push({ type: "line", label: "Vergelijking", skill: "1.4 Geldigheid", tb: TB_LIN, model: P.eqHtml,
                            check: v => stepOk(checkEquationLine(v, P, { steps: [] }), "Deze vergelijking past niet bij de grens van het model.") });
                        parts.push({ type: "line", label: "Domein", skill: "1.4 Geldigheid", tb: TB_DOM, model: P.domHtml,
                            check: v => solvedOk(MOD14.checkDom(v, P, { steps: [{ latex: "vergelijking" }], valueFound: true }), `Schrijf het domein op als 0 ≤ ${xv} ≤ … met de juiste grens.`) });
                    } else {
                        const C = P.ctx14;
                        parts.push({ type: "line", label: "Vergelijking", skill: "1.4 Twee modellen", tb: TB_LIN, model: P.eqHtml,
                            check: v => stepOk(MOD14.checkCmp(v, P, { steps: [], valueFound: false }), "Stel de twee formules aan elkaar gelijk.") });
                        parts.push({ type: "line", label: C ? `Gelijk bij ${xv} =` : "x-coördinaat", skill: "1.4 Twee modellen", tb: TB_LIN, model: `${vHtml(xv)} = ${fmt(P.solution)}`,
                            check: v => { const r = MOD14.checkCmp(withLhs(v, xv), P, { steps: [{ latex: "vergelijking", note: "vergelijking" }], valueFound: false }); return r.valueFound ? RES_OK : { ok: false, msg: h1Msg(r.msg, "Dit klopt niet.") }; } });
                        if (C) parts.push({ type: "line", label: "A of B", skill: "1.4 Twee modellen", tb: TB_PICK, model: `${C.thing} ${P.answer}`,
                            check: v => solvedOk(MOD14.checkCmp(v, P, { steps: [{ latex: "vergelijking", note: "vergelijking" }], valueFound: true }), "Kijk na het snijpunt naar de richtingscoëfficiënten.") });
                        else parts.push({ type: "line", label: "y-coördinaat", skill: "1.4 Twee modellen", tb: TB_LIN, model: `${vHtml("y")} = ${fmt(P.ys)}`,
                            check: v => solvedOk(MOD14.checkCmp(withLhs(v, "y"), P, { steps: [{ latex: "vergelijking", note: "vergelijking" }], valueFound: true }), "De y-coördinaat klopt niet.") });
                    }
                }
                return parts;
            }

            const CH = {
                id: "H1", title: "Hoofdstuk 1 Formules en grafieken", all: "H1 compleet",
                sections: ["1.1", "1.2", "1.3", "1.4"],
                LEVELS: {
                    "1.1": ["Formule opstellen", "Formule bij een tabel", "Formule bij een grafiek", "Formule gebruiken", "Vergelijking oplossen"],
                    "1.2": ["Richtingscoëfficiënt", "Lijn door twee punten", "Twee punten uit een grafiek", "Lineair verband in een tabel", "Evenwijdige lijn"],
                    "1.3": ["Interpoleren", "Extrapoleren", "Recht evenredig", "Omgekeerd evenredig", "Welk verband?"],
                    "1.4": ["Lineair of niet?", "Model opstellen", "Geldigheid", "Twee modellen"]
                },
                GEN: { "1.1": MOD11.generate, "1.2": MOD12.generate, "1.3": MOD13.generate, "1.4": MOD14.generate },
                SECTION_NAME: { "1.1": "1.1 Lineaire formules", "1.2": "1.2 Een lijn door twee punten", "1.3": "1.3 Interpoleren, extrapoleren en evenredigheid", "1.4": "1.4 Wiskundige modellen" },
                makeParts: h1Parts
            };
