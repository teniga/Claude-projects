            /* =================================================================
               6. OPGAVEN 11.1 — DE WORTEL-N-WET
                  som S, gemiddelde X̄, som van verschillende variabelen, kansen, n bepalen
               ================================================================= */
            const CAT_SOM = "Som S";
            const CAT_GEM = "Gemiddelde X̄";
            const CAT_VER = "Verschillende variabelen";
            const CAT_KANS = "Kans met S of X̄";
            const CAT_N = "Steekproefgrootte n";

            const ES = "E(S)", SS = "σ(S)", EXB = `E(${XB})`, SXB = `σ(${XB})`;
            const sqrtTxt = v => `√${nl(v)}`;
            // Mooie weergave van σ√n of σ/√n: exact als het uitkomt, anders ook afgerond
            function exactTxt(v, form) { return Math.abs(v - roundTo(v, 4)) < 1e-9 ? nl(v) : `${form} ≈ ${nl(roundTo(v, 2), 2)}`; }

            const WN_STORIES = [
                { icon: "🍎", one: "een appel", many: "appels", unit: "gram", mus: [150, 160, 180], sigmas: [10, 12, 15], ns: [6, 8, 9, 10, 16],
                  base: (m, s) => `Het gewicht van een appel is normaal verdeeld met μ = ${nl(m)} gram en σ = ${nl(s)} gram.`,
                  sumWhat: n => `het totale gewicht van een zak met ${n} appels`, meanWhat: n => `het gemiddelde gewicht van ${n} appels`,
                  sumGroups: [["gewicht", "totale", "totaal", "totaalgewicht", "zak", "som"]], meanGroups: [["gewicht", "gemiddelde", "gemiddeld"]] },
                { icon: "🥚", one: "een ei", many: "eieren", unit: "gram", mus: [58, 60, 62], sigmas: [3, 4, 5], ns: [6, 10, 12, 30],
                  base: (m, s) => `Het gewicht van een ei is normaal verdeeld met μ = ${nl(m)} gram en σ = ${nl(s)} gram.`,
                  sumWhat: n => `het totale gewicht van ${n} eieren`, meanWhat: n => `het gemiddelde gewicht van ${n} eieren`,
                  sumGroups: [["gewicht", "totale", "totaal", "totaalgewicht", "som"]], meanGroups: [["gewicht", "gemiddelde", "gemiddeld"]] },
                { icon: "☕", one: "een bekertje koffie", many: "bekertjes", unit: "ml", mus: [150, 180, 200], sigmas: [6, 8, 9], ns: [9, 16, 25, 36],
                  base: (m, s) => `Een koffieautomaat vult bekertjes. De inhoud is normaal verdeeld met μ = ${nl(m)} ml en σ = ${nl(s)} ml.`,
                  sumWhat: n => `de totale hoeveelheid koffie in ${n} bekertjes`, meanWhat: n => `de gemiddelde inhoud van ${n} bekertjes`,
                  sumGroups: [["inhoud", "hoeveelheid", "totale", "totaal", "koffie", "som", "ml"]], meanGroups: [["inhoud", "hoeveelheid", "gemiddelde", "gemiddeld", "koffie"]] },
                { icon: "🛗", one: "een volwassene", many: "personen", unit: "kg", mus: [75, 80], sigmas: [10, 12, 15], ns: [8, 9, 12, 16],
                  base: (m, s) => `Het gewicht van een volwassene is normaal verdeeld met μ = ${nl(m)} kg en σ = ${nl(s)} kg.`,
                  sumWhat: n => `het totale gewicht van ${n} personen in een lift`, meanWhat: n => `het gemiddelde gewicht van ${n} personen`,
                  sumGroups: [["gewicht", "totale", "totaal", "totaalgewicht", "som"]], meanGroups: [["gewicht", "gemiddelde", "gemiddeld"]] }
            ];
            const VER_STORIES = [
                { icon: "📦", text: (a, b) => `Een pakket bestaat uit een doos en een boek. Het gewicht van de doos is normaal verdeeld met μ = ${nl(a.mu)} gram en σ = ${nl(a.sd)} gram; het gewicht van het boek met μ = ${nl(b.mu)} gram en σ = ${nl(b.sd)} gram. T is het totale gewicht van het pakket.`,
                  a: { mus: [200, 250, 300], sds: [8, 10, 12] }, b: { mus: [500, 600, 750], sds: [20, 24, 25] }, na: 1 },
                { icon: "🥚", text: (a, b, k) => `Een doos eieren bevat ${k} eieren. Het gewicht van een ei is normaal verdeeld met μ = ${nl(a.mu)} gram en σ = ${nl(a.sd)} gram; het gewicht van de lege doos met μ = ${nl(b.mu)} gram en σ = ${nl(b.sd)} gram. T is het totale gewicht van een volle doos.`,
                  a: { mus: [58, 60, 62], sds: [3, 4] }, b: { mus: [20, 25, 30], sds: [1, 2, 3] }, ks: [6, 10, 12] },
                { icon: "🏃", text: (a, b) => `Bij een estafette lopen twee atleten na elkaar. De tijd van de eerste loper is normaal verdeeld met μ = ${nl(a.mu)} s en σ = ${nl(a.sd)} s; van de tweede loper met μ = ${nl(b.mu)} s en σ = ${nl(b.sd)} s. T is de totale tijd.`,
                  a: { mus: [11.8, 12.2, 12.5], sds: [0.3, 0.4] }, b: { mus: [11.5, 12, 12.4], sds: [0.2, 0.3, 0.5] }, na: 1 }
            ];

            // Controle van E(…) en σ(…) in de invulrij. kind: "sum" | "mean" | "ver"
            function eSigmaForm(P) {
                const eLab = P.kind === "mean" ? EXB : P.kind === "sum" ? ES : "E(T)";
                const sLab = P.kind === "mean" ? SXB : P.kind === "sum" ? SS : "σ(T)";
                return {
                    id: "es", phase: "pre", tag: "E en σ", badge: "E en σ",
                    promptHtml: `Bereken ${eLab} en ${sLab}. Komt ${sLab} niet mooi uit, rond dan af op 2 decimalen (of schrijf hem exact, bijvoorbeeld 5√10).`,
                    fields: [{ type: "text", labelHtml: `${eLab} =`, numeric: true, width: "w-28" }, { type: "text", labelHtml: `&nbsp;&nbsp;${sLab} =`, numeric: true, width: "w-28" }],
                    check: (vals) => {
                        const e = h11Num(vals[0]), s = h11Num(vals[1]);
                        if (!Number.isFinite(e.v)) return { status: "wrong", msg: `Vul bij ${eLab} een getal in.` };
                        if (Math.abs(e.v - P.E) > 1e-6) {
                            if (P.kind === "sum" && Math.abs(e.v - P.mu) < 1e-6) return { status: "wrong", msg: `Voor de som van n = ${P.n} waarden geldt ${ES} = n · E(X) = ${P.n} · ${nl(P.mu)}.` };
                            if (P.kind === "mean" && Math.abs(e.v - P.mu * P.n) < 1e-6) return { status: "wrong", msg: `Dat is de verwachting van de som. Voor het gemiddelde geldt ${EXB} = E(X).` };
                            if (P.kind === "ver" && P.k > 1 && Math.abs(e.v - (P.a.mu + P.b.mu)) < 1e-6) return { status: "wrong", msg: `Er zitten ${P.k} eieren in de doos: E(T) = ${P.k} · ${nl(P.a.mu)} + ${nl(P.b.mu)}.` };
                            return { status: "wrong", msg: `${eLab} klopt niet. ${P.ruleE}` };
                        }
                        if (!Number.isFinite(s.v)) return { status: "wrong", msg: `Vul bij ${sLab} een getal in.` };
                        const m = h11Match(s, P.S, 2);
                        if (m === "round") return { status: "wrong", msg: `${sLab} komt niet mooi uit: rond af op 2 decimalen.` };
                        if (m === "bad") {
                            const near = (v) => Math.abs(s.v - v) < 0.006;
                            if (P.kind === "sum") {
                                if (near(P.sd * P.n)) return { status: "wrong", msg: `Let op: ${SS} = √n · σ(X), niet n · σ(X). Standaardafwijkingen groeien minder hard dan verwachtingen.` };
                                if (near(P.sd)) return { status: "wrong", msg: `Bij de som wordt de spreiding groter: ${SS} = √n · σ(X).` };
                                if (near(P.sd / Math.sqrt(P.n))) return { status: "wrong", msg: `Dat is σ van het gemiddelde. Voor de som geldt ${SS} = √n · σ(X).` };
                                if (near(P.sd * P.sd * P.n)) return { status: "wrong", msg: "Dat is de variantie van de som. Neem nog de wortel." };
                            } else if (P.kind === "mean") {
                                if (near(P.sd / P.n)) return { status: "wrong", msg: `Let op: ${SXB} = σ(X) / √n, niet σ(X) / n.` };
                                if (near(P.sd)) return { status: "wrong", msg: `Een gemiddelde spreidt minder dan één waarde: ${SXB} = σ(X) / √n.` };
                                if (near(P.sd * Math.sqrt(P.n))) return { status: "wrong", msg: `Dat is σ van de som. Voor het gemiddelde geldt ${SXB} = σ(X) / √n.` };
                            } else {
                                const sa = P.a.sd * Math.sqrt(P.k);
                                if (near(P.k * P.a.sd + P.b.sd) || near(P.a.sd + P.b.sd)) return { status: "wrong", msg: "Standaardafwijkingen mag je niet optellen. Tel de varianties op en neem dan de wortel: σ(T) = √(σ₁² + σ₂²)." };
                                if (near(sa * sa + P.b.sd * P.b.sd)) return { status: "wrong", msg: "Dat is de variantie van T. Neem nog de wortel." };
                                if (P.k > 1 && near(Math.sqrt(P.k * P.k * P.a.sd * P.a.sd + P.b.sd * P.b.sd))) return { status: "wrong", msg: `Voor ${P.k} eieren samen is de standaardafwijking √${P.k} · ${nl(P.a.sd)} (wortel-n-wet), niet ${P.k} · ${nl(P.a.sd)}.` };
                            }
                            return { status: "wrong", msg: `${sLab} klopt niet. ${P.ruleS}` };
                        }
                        return { status: "ok" };
                    },
                    summaryHtml: () => `${eLab} = ${nl(P.E)} &nbsp;&nbsp; ${sLab} = ${P.Stxt}`
                };
            }

            // ---------- E en σ van een som of gemiddelde (alleen invullen) ----------
            function buildES(category, kind, mu, sd, n, story) {
                const E = kind === "sum" ? n * mu : mu;
                const S = kind === "sum" ? sd * Math.sqrt(n) : sd / Math.sqrt(n);
                const Stxt = exactTxt(S, kind === "sum" ? `${nl(sd)} · √${n}` : `${nl(sd)} / √${n}`);
                const V = kind === "sum" ? "S" : "X̄", VH = varHtml(V);
                const eLab = kind === "sum" ? ES : EXB, sLab = kind === "sum" ? SS : SXB;
                const what = story ? (kind === "sum" ? story.sumWhat(n) : story.meanWhat(n)) : (kind === "sum" ? `de som van n = ${n} onafhankelijke waarnemingen van X` : `het gemiddelde van n = ${n} onafhankelijke waarnemingen van X`);
                const P = {
                    category, kind, mu, sd, n, E, S, Stxt, story, noFormula: true,
                    label: story ? `${story.icon} ${kind === "sum" ? "som" : "gemiddelde"} van ${n} ${story.many}` : `μ = ${nl(mu)}, σ = ${nl(sd)}, n = ${n}: ${eLab}, ${sLab}`,
                    equationLatex: "\\text{Wortel-n-wet}",
                    storyHtml: `${story ? story.base(mu, sd) : `X is normaal verdeeld met μ = ${nl(mu)} en σ = ${nl(sd)}.`} ${VH} is ${what}. <strong>Bereken ${eLab} en ${sLab}.</strong>`,
                    ruleE: kind === "sum" ? `${ES} = n · E(X).` : `${EXB} = E(X).`,
                    ruleS: kind === "sum" ? `Wortel-n-wet: ${SS} = √n · σ(X).` : `Wortel-n-wet: ${SXB} = σ(X) / √n.`,
                    solvedMsg: "Uitstekend! Je hebt de wortel-n-wet goed gebruikt.",
                    target: 0, decimals: 2, ctx: { dist: { type: "norm" }, vars: {} }
                };
                P.btnHtml = P.label;
                P.forms = [eSigmaForm(P)];
                P.forms[0].animStep = 3;
                const fE = kind === "sum" ? `${ES} = n · E(X) = ${n} · ${nl(mu)}` : `${EXB} = E(X)`;
                const fS = kind === "sum" ? `${SS} = √n · σ(X) = √${n} · ${nl(sd)}` : `${SXB} = σ(X) / √n = ${nl(sd)} / √${n}`;
                P.lines = { given: [`E(X) = ${nl(mu)}`, `σ(X) = ${nl(sd)}`, `n = ${n}`], rule: kind === "sum" ? [`${ES} = n · E(X)`, `${SS} = √n · σ(X)`] : [`${EXB} = E(X)`, `${SXB} = σ(X) / √n`], fill: [fE, fS], res: [`${eLab} = ${nl(E)}`, `${sLab} = ${Stxt}`] };
                P.explanations = [
                    { title: "Stap 1: De opgave", body: `Eén waarneming X: E(X) = ${nl(mu)} en σ(X) = ${nl(sd)}. ${VH} is ${what}.`, rule: "Bij een som of gemiddelde van n onafhankelijke waarnemingen gebruik je de wortel-n-wet." },
                    { title: "Stap 2: Wortel-n-wet", body: kind === "sum" ? `Voor de som: ${ES} = n · E(X) en ${SS} = √n · σ(X).` : `Voor het gemiddelde: ${EXB} = E(X) en ${SXB} = σ(X) / √n.`, rule: kind === "sum" ? "De verwachting gaat keer n, de standaardafwijking maar keer √n." : "Het gemiddelde spreidt minder: deel σ door √n." },
                    { title: "Stap 3: Invullen", body: `${fE} en ${fS}.`, rule: "Reken met de exacte waarde; rond pas aan het eind af." },
                    { title: "Stap 4: Uitkomst", body: `${eLab} = ${nl(E)} en ${sLab} = ${Stxt}.`, rule: kind === "sum" ? "Som: E × n, σ × √n." : "Gemiddelde: E blijft gelijk, σ / √n." }
                ];
                P.banners = [[], P.lines.rule, P.lines.fill, P.lines.res];
                P.notebook = [`${fE} = ${nl(E)}`, `${fS} = ${Stxt}`];
                return P;
            }

            // ---------- Som van verschillende variabelen ----------
            function buildVer(category, a, b, k, story) {
                k = k || 1;
                const E = k * a.mu + b.mu;
                const S = Math.sqrt(k * a.sd * a.sd + b.sd * b.sd);
                const Stxt = exactTxt(S, k > 1 ? `√(${k} · ${nl(a.sd)}² + ${nl(b.sd)}²)` : `√(${nl(a.sd)}² + ${nl(b.sd)}²)`);
                const text = story ? story.text(a, b, k)
                    : `X en Y zijn onafhankelijk en normaal verdeeld: X met μ = ${nl(a.mu)} en σ = ${nl(a.sd)}, Y met μ = ${nl(b.mu)} en σ = ${nl(b.sd)}. T = ${k > 1 ? `X₁ + … + X${k === 2 ? "₂" : "<sub>" + k + "</sub>"} + Y (${k} keer X)` : "X + Y"}.`;
                const P = {
                    category, kind: "ver", a, b, k, E, S, Stxt, story, noFormula: true,
                    label: story ? `${story.icon} totaal T${k > 1 ? " (" + k + " stuks + 1)" : ""}` : `T = ${k > 1 ? k + "·X" : "X"} + Y: E(T), σ(T)`,
                    equationLatex: "\\text{Som}",
                    storyHtml: `${text} <strong>Bereken E(T) en σ(T).</strong>`,
                    ruleE: `De verwachtingen tel je op: E(T) = ${k > 1 ? k + " · " : ""}E(X) + E(Y).`,
                    ruleS: `De varianties tel je op: σ(T) = √(${k > 1 ? k + " · " : ""}σ(X)² + σ(Y)²).`,
                    solvedMsg: "Uitstekend! Verwachtingen en varianties opgeteld.",
                    target: 0, decimals: 2, ctx: { dist: { type: "norm" }, vars: {} }
                };
                P.btnHtml = P.label;
                P.forms = [eSigmaForm(P)];
                P.forms[0].animStep = 3;
                const fE = `E(T) = ${k > 1 ? k + " · " : ""}${nl(a.mu)} + ${nl(b.mu)}`;
                const fS = `σ(T) = √(${k > 1 ? k + " · " : ""}${nl(a.sd)}² + ${nl(b.sd)}²)`;
                P.lines = { given: [`X: μ = ${nl(a.mu)}, σ = ${nl(a.sd)}`, `Y: μ = ${nl(b.mu)}, σ = ${nl(b.sd)}`].concat(k > 1 ? [`${k} keer X`] : []),
                    rule: [`E(T) = ${k > 1 ? k + " · " : ""}E(X) + E(Y)`, `σ(T) = √(${k > 1 ? k + " · " : ""}σ(X)² + σ(Y)²)`], fill: [fE, fS], res: [`E(T) = ${nl(E)}`, `σ(T) = ${Stxt}`] };
                P.explanations = [
                    { title: "Stap 1: De opgave", body: text, rule: "T is een som van onafhankelijke toevalsvariabelen." },
                    { title: "Stap 2: Regels", body: `Verwachtingen tel je op. Bij onafhankelijke variabelen tel je de varianties (σ²) op, niet de standaardafwijkingen.${k > 1 ? ` Voor ${k} keer X: variantie ${k} · σ(X)² (wortel-n-wet).` : ""}`, rule: "σ(X + Y) = √(σ(X)² + σ(Y)²)." },
                    { title: "Stap 3: Invullen", body: `${fE} en ${fS}.`, rule: "Eerst kwadrateren, optellen, dan pas de wortel." },
                    { title: "Stap 4: Uitkomst", body: `E(T) = ${nl(E)} en σ(T) = ${Stxt}.`, rule: "Standaardafwijkingen mag je nooit zomaar optellen." }
                ];
                P.banners = [[], P.lines.rule, P.lines.fill, P.lines.res];
                P.notebook = [`${fE} = ${nl(E)}`, `${fS} = ${Stxt}`];
                return P;
            }

            // ---------- Steekproefgrootte n ----------
            // kind "mean": σ(X̄) ≤ c → kleinste n; kind "sum": σ(S) ≤ c → grootste n
            function buildN(category, kind, sd, c, story) {
                const r = kind === "mean" ? Math.pow(sd / c, 2) : Math.pow(c / sd, 2);
                const nAns = kind === "mean" ? Math.ceil(r - 1e-9) : Math.floor(r + 1e-9);
                const sLab = kind === "mean" ? SXB : SS;
                const cond = `${sLab} ≤ ${nl(c)}`;
                const text = story
                    ? (kind === "mean" ? `${story.base(story.mus[0], sd)} Hoeveel ${story.many} moet je minstens nemen zodat de standaardafwijking van ${story.icon === "☕" ? "de gemiddelde inhoud" : "het gemiddelde gewicht"} hoogstens ${nl(c)} ${story.unit} is?`
                        : `${story.base(story.mus[0], sd)} Hoeveel ${story.many} mogen er hoogstens samen zijn zodat de standaardafwijking van het totaal hoogstens ${nl(c)} ${story.unit} is?`)
                    : (kind === "mean" ? `X heeft σ = ${nl(sd)}. ${XB} is het gemiddelde van n onafhankelijke waarnemingen van X. Hoe groot moet n minstens zijn zodat ${cond}?`
                        : `X heeft σ = ${nl(sd)}. S is de som van n onafhankelijke waarnemingen van X. Hoe groot mag n hoogstens zijn zodat ${cond}?`);
                const P = {
                    category, kind: "n", nKind: kind, sd, c, nAns, story, noFormula: true,
                    label: story ? `${story.icon} ${kind === "mean" ? "minstens" : "hoogstens"} hoeveel ${story.many}?` : `σ = ${nl(sd)}: ${cond}, n = ?`,
                    equationLatex: "\\text{n}",
                    storyHtml: `${text} <strong>Bereken n.</strong>`,
                    solvedMsg: "Uitstekend! Dit is de juiste steekproefgrootte.",
                    target: 0, decimals: 0, ctx: { dist: { type: "norm" }, vars: {} }
                };
                P.btnHtml = P.label;
                const eq = kind === "mean" ? `${nl(sd)} / √n ≤ ${nl(c)}` : `√n · ${nl(sd)} ≤ ${nl(c)}`;
                const sq = kind === "mean" ? `√n ≥ ${nl(sd)} / ${nl(c)} = ${nl(roundTo(sd / c, 4))}` : `√n ≤ ${nl(c)} / ${nl(sd)} = ${nl(roundTo(c / sd, 4))}`;
                const nn = kind === "mean" ? `n ≥ ${nl(roundTo(r, 4))}` : `n ≤ ${nl(roundTo(r, 4))}`;
                const valAt = m => kind === "mean" ? sd / Math.sqrt(m) : sd * Math.sqrt(m);
                P.forms = [{
                    id: "n", phase: "pre", tag: "n", badge: "n",
                    promptHtml: `Los de ongelijkheid ${eq} op en geef het antwoord als geheel getal.`,
                    fields: [{ type: "text", labelHtml: "n =", numeric: true, width: "w-24" }],
                    check: (vals) => {
                        const v = h11Num(vals[0]);
                        if (!Number.isFinite(v.v)) return { status: "wrong", msg: "Vul een getal in." };
                        if (Math.abs(v.v - Math.round(v.v)) > 1e-9) return { status: "wrong", msg: "n is een aantal: geef een geheel getal." };
                        const m = Math.round(v.v);
                        if (m === nAns) return { status: "ok" };
                        if (Math.abs(m - (kind === "mean" ? sd / c : c / sd)) < 0.6) return { status: "wrong", msg: `Dat is √n. Kwadrateer nog: n ${kind === "mean" ? "≥" : "≤"} (${kind === "mean" ? nl(sd) + " / " + nl(c) : nl(c) + " / " + nl(sd)})².` };
                        if (kind === "mean" && m === nAns - 1) return { status: "wrong", msg: `Bij n = ${m} is ${SXB} = ${nl(roundTo(valAt(m), 3))}; dat is nog groter dan ${nl(c)}. Rond naar boven af.` };
                        if (kind === "sum" && m === nAns + 1) return { status: "wrong", msg: `Bij n = ${m} is ${SS} = ${nl(roundTo(valAt(m), 3))}; dat is al groter dan ${nl(c)}. Rond naar beneden af.` };
                        if (kind === "mean" && m > nAns) return { status: "wrong", msg: `Met n = ${m} lukt het ook, maar het kan met minder. Gevraagd is de kleinste n.` };
                        if (kind === "sum" && m < nAns) return { status: "wrong", msg: `Met n = ${m} lukt het ook, maar er mogen er meer. Gevraagd is de grootste n.` };
                        if (kind === "mean" && Math.abs(m - Math.ceil(sd / c)) < 1e-9) return { status: "wrong", msg: `Let op de wortel: ${SXB} = σ / √n, dus √n ≥ ${nl(sd)} / ${nl(c)}.` };
                        return { status: "wrong", msg: `n klopt niet. Stel de ongelijkheid op: ${eq}.` };
                    },
                    summaryHtml: () => `n = ${nAns}`,
                    animStep: 3
                }];
                P.lines = { given: [`σ(X) = ${nl(sd)}`, `eis: ${cond}`], rule: [kind === "mean" ? `${SXB} = σ / √n` : `${SS} = √n · σ`, eq], fill: [sq, nn], res: [`n = ${nAns}`] };
                P.explanations = [
                    { title: "Stap 1: De opgave", body: text, rule: "Stel een ongelijkheid op met de wortel-n-wet." },
                    { title: "Stap 2: Ongelijkheid", body: `${kind === "mean" ? `${SXB} = σ / √n` : `${SS} = √n · σ`}, dus ${eq}.`, rule: kind === "mean" ? "Hoe groter n, hoe kleiner σ(X̄)." : "Hoe groter n, hoe groter σ(S)." },
                    { title: "Stap 3: Oplossen", body: `${sq}, dus ${nn}.`, rule: "Kwadrateer om √n weg te werken." },
                    { title: "Stap 4: Afronden", body: kind === "mean" ? `n moet minstens ${nl(roundTo(r, 4))} zijn, dus n = ${nAns} (naar boven afronden).` : `n mag hoogstens ${nl(roundTo(r, 4))} zijn, dus n = ${nAns} (naar beneden afronden).`, rule: "Controleer: vul n in en kijk of aan de eis is voldaan." }
                ];
                P.banners = [[], P.lines.rule, P.lines.fill, P.lines.res];
                P.notebook = [eq, sq, `${nn}, dus n = ${nAns}`];
                return P;
            }

            // ---------- Kans met een som of gemiddelde ----------
            // ev: { type: "lt"|"gt", a }
            function buildKans(category, kind, mu, sd, n, ev, story) {
                const E = kind === "sum" ? n * mu : mu;
                const S = kind === "sum" ? sd * Math.sqrt(n) : sd / Math.sqrt(n);
                const V = kind === "sum" ? "S" : "X̄", VH = varHtml(V);
                const target = ev.type === "lt" ? normCdf(ev.a, E, S) : 1 - normCdf(ev.a, E, S);
                const rounded = nl(roundTo(target, 3), 3);
                const notH = `P(${VH} ${ev.type === "lt" ? "&lt;" : "&gt;"} ${nl(ev.a)})`;
                const nwH = `P(${VH} ${ev.type === "lt" ? "≤" : "≥"} ${nl(ev.a)})`;
                const sExact = kind === "sum" ? `${nl(sd)} · √${n}` : `${nl(sd)} / √${n}`;
                const sNum = kind === "sum" ? `${pt(sd)}*√${n}` : `${pt(sd)}/√${n}`;
                const Stxt = exactTxt(S, sExact);
                const sLab = kind === "sum" ? SS : SXB, eLab = kind === "sum" ? ES : EXB;
                const unit = story ? " " + story.unit : "";
                const what = story ? (kind === "sum" ? story.sumWhat(n) : story.meanWhat(n)) : (kind === "sum" ? `de som van n = ${n} onafhankelijke waarnemingen van X` : `het gemiddelde van n = ${n} onafhankelijke waarnemingen van X`);
                const word = ev.type === "lt" ? "kleiner dan" : "groter dan";
                const P = {
                    category, kind, mu, sd, n, E, S, ev, target, rounded, story, probVar: V,
                    decimals: 3, notationHtml: notH, nwHtml: nwH,
                    ctx: { dist: { type: "norm" }, vars: { "μ": E, "σ": S } },
                    label: story ? `${story.icon} kans: ${kind === "sum" ? "totaal" : "gemiddelde"} ${word} ${nl(ev.a)}${unit}` : `μ = ${nl(mu)}, σ = ${nl(sd)}, n = ${n}: ${notH}`,
                    equationLatex: "\\text{Kans}",
                    storyHtml: `${story ? story.base(mu, sd) : `X is normaal verdeeld met μ = ${nl(mu)} en σ = ${nl(sd)}.`} ${VH} is ${what}. <strong>Bereken de kans dat ${VH} ${word} ${nl(ev.a)}${unit} is.</strong> <span style="color:var(--text-soft)">(Rond af op 3 decimalen.)</span>`
                };
                P.btnHtml = P.label;
                const wrongs = [];
                const addW = (v, msg) => { if (Number.isFinite(v) && Math.abs(v - target) > 1e-6) wrongs.push({ value: v, msg }); };
                addW(1 - target, "Je hebt de verkeerde kant van de grens genomen.");
                const tail = (m, s) => ev.type === "lt" ? normCdf(ev.a, m, s) : 1 - normCdf(ev.a, m, s);
                addW(tail(E, sd), `Je rekent met σ = ${nl(sd)} van één waarneming. Gebruik de wortel-n-wet: ${sLab} = ${sExact}.`);
                if (kind === "sum") addW(tail(E, sd * n), `Let op: ${SS} = √n · σ(X), niet n · σ(X).`);
                else addW(tail(E, sd / n), `Let op: ${SXB} = σ(X) / √n, niet σ(X) / n.`);
                P.eventHint = (v) => { const w = wrongs.find(x => Math.abs(x.value - v) < 1e-6); return (w ? w.msg + " " : "") + `Schrijf ${notH}.`; };
                P.valueHint = (v, tol) => { const w = wrongs.find(x => Math.abs(x.value - v) <= Math.max(tol, 1e-9)); return w ? w.msg : ""; };
                P.isNwReady = (ast) => {
                    if (containsNode(ast, nd => nd.op === "func")) return true;
                    if (ast.op !== "prob") return false;
                    const e = ast.event;
                    return !e.eq && (!e.lo || e.loIncl) && (!e.hi || e.hiIncl);
                };
                P.nwNeededMsg = `Goed! Op de NumWorks gebruik je ≤ of ≥. Bij een normale verdeling is ${notH} = ${nwH}. Schrijf die vorm erachter: ${notH} = ${nwH} =`;
                P.paramSpec = wnParamSpec({
                    mu: E, sd: S, sigma1: sd, n, kind, exactTxt: sExact,
                    muWrong: kind === "sum" ? [{ v: mu, msg: `Voor de som is μ = ${ES} = n · E(X) = ${n} · ${nl(mu)}.` }] : [{ v: mu * n, msg: `Voor het gemiddelde is μ = ${EXB} = E(X) = ${nl(mu)}.` }],
                    nextMsg: `Bekijk nu in het animatiescherm hoe je dit invult op de NumWorks. Schrijf daarna het antwoord op: ${notH} ≈ … (3 decimalen).`
                });
                const wnf = wnForm({ kind, mu, sd, n, askMsg: `Schrijf nu de kansnotatie op, zonder antwoord, bijvoorbeeld ${notH} =`, animStep: 1 });
                P.forms = [wnf];
                P.paramsKnownAfter = "wn";
                if (story) {
                    const groups = kind === "sum" ? story.sumGroups : story.meanGroups;
                    P.forms = [{
                        id: "xdef", phase: "pre", tag: V, badge: `${V} benoemd`,
                        promptHtml: `Schrijf eerst op wat ${VH} is.`,
                        modelHtml: `${VH} is ${what}`,
                        fields: [{ type: "text", labelHtml: `${VH} is`, width: "flex-1 min-w-[200px]", placeholder: kind === "sum" ? "het totale …" : "het gemiddelde …" }],
                        check: (vals) => {
                            const r = h11TextCheck(vals[0], { groups, strip: /^((x|s)\s+is\s+)?/, emptyMsg: `Vul in wat ${V} is.`, wrongMsg: `Waar gaat het om? Bijvoorbeeld: ${VH} is ${what}.` });
                            if (r.status === "wrong") return r;
                            if (kind === "mean" && !/gemiddel/i.test(vals[0])) return { status: "wrong", msg: `${VH} is een gemiddelde. Schrijf: ${VH} is het gemiddelde …` };
                            if (kind === "sum" && /gemiddel/i.test(vals[0])) return { status: "wrong", msg: `${VH} is geen gemiddelde maar een totaal (de som).` };
                            return r;
                        },
                        summaryHtml: (vals) => `${VH} is ${String(vals[0]).replace(/[<>&]/g, "").replace(/^\s*((x̄|x|s)\s+is\s+)/i, "")}`,
                        askMsg: `Pas nu de wortel-n-wet toe: schrijf ${eLab} en ${sLab} op.`
                    }, wnf];
                }
                const side = ev.type === "lt" ? "links" : "rechts";
                P.explanations = [
                    { title: "Stap 1: De opgave", body: `${VH} is ${what}. Gevraagd: de kans dat ${VH} ${word} ${nl(ev.a)} is.`, rule: "Een som of gemiddelde van normaal verdeelde waarden is ook normaal verdeeld." },
                    { title: "Stap 2: Wortel-n-wet", body: `${eLab} = ${kind === "sum" ? `${n} · ${nl(mu)} = ${nl(E)}` : nl(E)} en ${sLab} = ${sExact}${Math.abs(S - roundTo(S, 4)) < 1e-9 ? " = " + nl(S) : ""}. Dus ${VH} is normaal verdeeld met μ = ${nl(E)} en σ = ${Stxt}.`, rule: kind === "sum" ? "Som: E × n, σ × √n." : "Gemiddelde: E blijft gelijk, σ / √n." },
                    { title: "Stap 3: Kansnotatie", body: `${notH} is het gebied ${side} van ${nl(ev.a)}. Bij een normale verdeling is ${notH} = ${nwH}.`, rule: "Schrijf eerst de kansnotatie op, dan de NumWorks-vorm met ≤ of ≥." },
                    { title: "Stap 4: NumWorks & antwoord", body: `Kansrekenen-app → Normale verdeling → μ = ${pt(E)}, σ = ${sNum} → Volgende → ${ev.type === "lt" ? "P(X ≤ a)" : "P(X ≥ a)"} met ${pt(ev.a)}. Uitkomst ${String(+target.toPrecision(7))}, dus ${notH} ≈ <strong>${rounded}</strong>.`,
                      hiddenBody: `Kansrekenen-app → Normale verdeling → μ = ${pt(E)}, σ = ${sNum} → Volgende. Kies zelf het symbool, vul de grens in en rond af op 3 decimalen.`,
                      valueBody: `De NumWorks geeft ${String(+target.toPrecision(7))}. Rond zelf af op 3 decimalen: ${notH} ≈ …`,
                      noParamsBody: `${VH} is ${what}. Bereken met de wortel-n-wet μ en σ van ${VH}; die vul je straks zelf in.`,
                      rule: "Rond af op 3 decimalen." }
                ];
                P.explanations[1].noParamsBody = P.explanations[3].noParamsBody;
                P.banners = [
                    [],
                    [`${eLab} = ${nl(E)}`, `${sLab} = ${Stxt}`, `<strong>${VH} is normaal verdeeld</strong>`],
                    [`Gebied ${side} van ${nl(ev.a)}`, `<strong>${notH}</strong> = ${nwH}`],
                    [`NumWorks: ${nwH} = ${String(+target.toPrecision(7))}`, `<strong style="color: var(--emerald-dark);">${notH} ≈ ${rounded}</strong>`]
                ];
                P.bannersNoParams = [null, [`${eLab} = ?`, `${sLab} = ? <span style="color:var(--text-soft)">(wortel-n-wet, vul je zelf in)</span>`], null, null];
                P.bannersHidden = [null, null, null, [`Kansrekenen-app → Normale verdeling: μ = ${pt(E)}, σ = ${sNum} → Volgende`, `Kies nu zelf het symbool en vul de grens in`, `Schrijf zelf op: ${notH} ≈ … (3 decimalen)`]];
                P.bannersValue = [null, null, null, [`NumWorks: ${nwH} = ${String(+target.toPrecision(7))}`, `Rond nu zelf af: ${notH} ≈ … (3 decimalen)`]];
                P.notebook = (story ? [`${VH} is ${what}`] : []).concat([
                    wnf.line,
                    `${VH} is <strong>normaal</strong> verdeeld met μ = ${nl(E)} en σ = ${Stxt}`,
                    `${notH} = ${nwH} ≈ ${rounded}`]);
                return P;
            }

            // ---------- Generator ----------
            function niceS(v) { return Math.abs(v - roundTo(v, 2)) < 1e-9; }
            function generateWortel(catChoice, mode) {
                const cats = [CAT_SOM, CAT_GEM, CAT_VER, CAT_KANS, CAT_N];
                const cat = catChoice === "mixed" ? randChoice(cats) : catChoice;
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                for (let tries = 0; tries < 80; tries++) {
                    if (cat === CAT_SOM || cat === CAT_GEM) {
                        const kind = cat === CAT_SOM ? "sum" : "mean";
                        let mu, sd, n, st = null;
                        if (useStory) { st = randChoice(WN_STORIES); mu = randChoice(st.mus); sd = randChoice(st.sigmas); n = randChoice(st.ns); }
                        else { mu = randInt(4, 40) * 5; sd = randChoice([2, 3, 4, 5, 6, 8, 10, 12]); n = randChoice([4, 9, 16, 25, 36, 49, 64, 100, 10, 20, 50]); }
                        const P = buildES(cat, kind, mu, sd, n, st);
                        if (!niceS(P.S) && Math.abs((roundTo(P.S * 100, 6) % 1) - 0.5) < 0.05) continue;
                        return P;
                    }
                    if (cat === CAT_VER) {
                        if (useStory) {
                            const st = randChoice(VER_STORIES);
                            const a = { mu: randChoice(st.a.mus), sd: randChoice(st.a.sds) }, b = { mu: randChoice(st.b.mus), sd: randChoice(st.b.sds) };
                            const P = buildVer(cat, a, b, st.ks ? randChoice(st.ks) : 1, st);
                            if (!niceS(P.S) && Math.abs((roundTo(P.S * 100, 6) % 1) - 0.5) < 0.05) continue;
                            return P;
                        }
                        const trip = randChoice([[3, 4], [6, 8], [5, 12], [8, 15], [2, 3], [4, 5], [10, 24]]);
                        const a = { mu: randInt(4, 30) * 5, sd: trip[0] }, b = { mu: randInt(4, 30) * 5, sd: trip[1] };
                        const k = Math.random() < 0.3 ? randChoice([2, 3, 4]) : 1;
                        const P = buildVer(cat, a, b, k, null);
                        if (!niceS(P.S) && Math.abs((roundTo(P.S * 100, 6) % 1) - 0.5) < 0.05) continue;
                        return P;
                    }
                    if (cat === CAT_N) {
                        const kind = Math.random() < 0.6 ? "mean" : "sum";
                        const st = useStory ? randChoice(WN_STORIES) : null;
                        const sd = st ? randChoice(st.sigmas) : randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15]);
                        const c = kind === "mean" ? roundTo(sd / (2 + Math.random() * 6), 1) : roundTo(sd * (2.2 + Math.random() * 5), 0);
                        if (!(c > 0)) continue;
                        const r = kind === "mean" ? Math.pow(sd / c, 2) : Math.pow(c / sd, 2);
                        if (Math.abs(r - Math.round(r)) < 0.02 && Math.random() < 0.6) continue;     // meestal niet precies een geheel getal
                        if (r < 3) continue;
                        return buildN(cat, kind, sd, c, st);
                    }
                    // Kans
                    const kind = Math.random() < 0.5 ? "sum" : "mean";
                    let mu, sd, n, st = null;
                    if (useStory) { st = randChoice(WN_STORIES); mu = randChoice(st.mus); sd = randChoice(st.sigmas); n = randChoice(st.ns); }
                    else { mu = randInt(4, 40) * 5; sd = randChoice([2, 3, 4, 5, 6, 8, 10, 12]); n = randChoice([4, 9, 16, 25, 36, 49, 64]); }
                    const E = kind === "sum" ? n * mu : mu, S = kind === "sum" ? sd * Math.sqrt(n) : sd / Math.sqrt(n);
                    const type = randChoice(["lt", "gt"]);
                    const step = S >= 5 ? 1 : S >= 1 ? 0.5 : 0.1;
                    const a = roundTo(Math.round((E + (type === "gt" ? 1 : -1) * (0.3 + Math.random() * 1.8) * S) / step) * step, 4);
                    const P = buildKans(cat, kind, mu, sd, n, { type, a }, st);
                    if (P.target > 0.01 && P.target < 0.99 && Math.abs(roundTo(P.target * 1000, 6) % 1 - 0.5) > 0.02) return P;
                }
                return buildES(cat, "sum", 50, 4, 25, null);
            }

            // ---------- Animatiescherm ----------
            function wnChips(P, ctx, list, type, badge, anim) {
                return list.map((h, i) => ctx.chipBox([{ html: h, type: Array.isArray(type) ? type[i] : type }], { badge: i === 0 ? badge : undefined, animCls: anim ? "anim-enter" : "none" }));
            }
            function renderFormOnly(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const L = P.lines;
                if (k === 0) { col.appendChild(chipsRow(ctx, wnChips(P, ctx, L.given, "num", "gegeven", true))); return; }
                if (k === 1) { if (!ctx.silent) ctx.Sound.ping(1); col.appendChild(chipsRow(ctx, wnChips(P, ctx, L.rule, "var2", P.kind === "ver" ? "regels" : P.kind === "n" ? "ongelijkheid" : "wortel-n-wet", true))); return; }
                if (k === 2) {
                    L.fill.forEach((h, i) => ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2 + i); col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: h, type: "var1" }], { animCls: "anim-enter" })])); }, 300 + i * 700));
                    return;
                }
                if (!ctx.silent) ctx.Sound.success();
                col.appendChild(chipsRow(ctx, wnChips(P, ctx, L.res, "var1", "uitkomst", true)));
            }
            function renderKansStep(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const VH = varHtml(P.probVar);
                const eLab = P.kind === "sum" ? ES : EXB, sLab = P.kind === "sum" ? SS : SXB;
                const chart = () => buildNormalChart(P.E, P.S, { labels: [{ v: P.E, txt: nl(roundTo(P.E, 4)), bold: true }] });
                if (k === 0) {
                    col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: `μ = ${nl(P.mu)}`, type: "num" }], { badge: "één waarneming", animCls: "anim-enter" }), ctx.chipBox([{ html: `σ = ${nl(P.sd)}`, type: "num" }], { animCls: "anim-enter" }), ctx.chipBox([{ html: `n = ${P.n}`, type: "num" }], { animCls: "anim-enter" }), ctx.chipBox([{ html: `${P.notationHtml} = ?`, type: "group" }], { badge: "gevraagd", animCls: "anim-enter" })]));
                    return;
                }
                if (k === 1) {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: `${eLab} = ${ctx.hideParams ? "?" : nl(P.E)}`, type: "var1" }], { badge: "wortel-n-wet", animCls: "anim-enter" }), ctx.chipBox([{ html: `${sLab} = ${ctx.hideParams ? "?" : (P.kind === "sum" ? nl(P.sd) + " · √" + P.n : nl(P.sd) + " / √" + P.n)}`, type: "var1" }], { animCls: "anim-enter" })]));
                    if (!ctx.hideParams) { const c = chart(); c.svg.classList.add("anim-enter"); col.appendChild(c.svg); }
                    return;
                }
                if (k === 2) {
                    const row = chipsRow(ctx, [ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { badge: "kansnotatie", animCls: "anim-enter" })]);
                    col.appendChild(row);
                    const c = chart();
                    col.appendChild(c.svg);
                    c.marker(P.ev.a, nl(P.ev.a));
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); if (P.ev.type === "lt") c.shade(-1e9, P.ev.a, null, 900, false); else c.shade(P.ev.a, 1e9, null, 900, true); }, 400);
                    ctx.schedule(() => { row.appendChild(ctx.dot("=")); row.appendChild(ctx.chipBox([{ html: P.nwHtml, type: "var2" }], { badge: "NumWorks-vorm", animCls: "anim-flip" })); }, 1400);
                    return;
                }
                const sNum = P.kind === "sum" ? `${pt(P.sd)}*√${P.n}` : `${pt(P.sd)}/√${P.n}`;
                const rows = [{ sym: "μ", desc: "Gemiddelde", val: pt(P.E) }, { sym: "σ", desc: "Standaardafwijking", val: sNum }];
                if (ctx.hideCalc) { nwParamsOnly(ctx, col, "Normale verdeling", rows, "Laat een veld leeg om de bijbehorende waarde te berekenen.", `${P.notationHtml} ≈ …`, "kies zelf het symbool en de grens op je NumWorks"); return; }
                const reveal = ctx.progressive();
                const ps = nwParamScreen("Normale verdeling", rows, "Laat een veld leeg om de bijbehorende waarde te berekenen.");
                col.appendChild(ps.el);
                ps.select(0);
                ctx.schedule(() => ps.fill(0), 450);
                ctx.schedule(() => { ps.select(1); ps.fill(1); if (!ctx.silent) ctx.Sound.step(); }, 1000);
                ctx.schedule(() => ps.select(2), 1550);
                let cs = null, nc = null;
                ctx.schedule(() => {
                    col.innerHTML = "";
                    nc = nwNormChart(P.E, P.S);
                    cs = nwCalcScreen("Normale verdeling", `μ = ${pt(P.E)} σ = ${pt(roundTo(P.S, 6))}`, P.ev.type === "lt" ? "le" : "ge", nc.svg, ["le", "range", "ge"]);
                    cs.setOpen(true);
                    col.appendChild(cs.el);
                }, 2150);
                ctx.schedule(() => { cs.setOpen(false); cs.fillInputs(pt(P.ev.a)); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                ctx.schedule(() => { cs.setResult(String(+P.target.toPrecision(7))); if (P.ev.type === "lt") nc.fill(-1e9, P.ev.a); else nc.fill(P.ev.a, 1e9); if (!ctx.silent) ctx.Sound.ping(4); reveal(); }, 3700);
                ctx.schedule(() => {
                    reveal();
                    if (ctx.hideAnswer) col.appendChild(ctx.chipBox([{ html: `${P.notationHtml} ≈ …`, type: "one" }], { badge: "rond nu zelf af en schrijf het antwoord op", animCls: "anim-enter" }));
                    else { if (!ctx.silent) ctx.Sound.success(); col.appendChild(ctx.chipBox([{ html: `${P.notationHtml} ≈ ${P.rounded}`, type: "var1" }], { badge: "antwoord (3 decimalen)", animCls: "anim-enter" })); }
                }, 4500);
            }
            function renderWortelStep(P, k, ctx) { return P.noFormula ? renderFormOnly(P, k, ctx) : renderKansStep(P, k, ctx); }
            function renderWortelPrev(P, k, ctx) {
                let boxes;
                if (P.noFormula) {
                    const L = P.lines;
                    const list = k === 0 ? L.given : k === 1 ? L.rule : L.fill;
                    boxes = list.map(h => ctx.chipBox([{ html: h, type: k === 0 ? "num" : "var1" }], { animCls: "none" }));
                } else {
                    const eLab = P.kind === "sum" ? ES : EXB, sLab = P.kind === "sum" ? SS : SXB;
                    boxes = k === 0 ? [ctx.chipBox([{ html: `${P.notationHtml} = ?`, type: "group" }], { animCls: "none" })]
                        : k === 1 ? [ctx.chipBox([{ html: `${eLab} = ${ctx.hideParams ? "?" : nl(P.E)}`, type: "var1" }], { animCls: "none" }), ctx.chipBox([{ html: `${sLab} = ${ctx.hideParams ? "?" : P.kind === "sum" ? nl(P.sd) + " · √" + P.n : nl(P.sd) + " / √" + P.n}`, type: "var1" }], { animCls: "none" })]
                        : [ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { animCls: "none" })];
                }
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            const APP = {
                categories: [
                    { name: CAT_SOM, icon: "➕", cls: "bg-slate-50 border-slate-200" },
                    { name: CAT_GEM, icon: "⚖️", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: CAT_VER, icon: "🧩", cls: "bg-amber-50/50 border-amber-200" },
                    { name: CAT_KANS, icon: "📈", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: CAT_N, icon: "🔢", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generateWortel,
                parseCustom: () => null,
                customError: "Eigen opgaven invoeren kan in dit lab niet. Kies een voorbeeld of klik op 🎲 Willekeurige opgave.",
                renderStep: renderWortelStep,
                renderPrev: renderWortelPrev,
                autoplayExtra: (P, k) => P.noFormula ? (k === 2 ? 1700 : 600) : (k === 1 ? 900 : k === 2 ? 1700 : k === 3 ? 4600 : 300),
                checkStep: (raw, P, q) => h11NotationStep(raw, P, q),
                maxUnlocked: (P, q) => {
                    if (P.noFormula) return (P.forms || []).every(f => q.formsDone && q.formsDone[f.id]) ? 3 : 0;
                    return q.calcShown ? 3 : q.steps.length > 0 ? 2 : (P.forms || []).every(f => q.formsDone && q.formsDone[f.id]) ? 1 : 0;
                },
                lockHint: (P, q, k) => {
                    if (P.noFormula) return P.kind === "n" ? "Bereken eerst zelf n." : "Bereken eerst zelf E en σ (de rij hierboven).";
                    if (k === 1) return "Vul eerst zelf de rij hierboven in (de letter en de wortel-n-wet).";
                    if (k === 2) return "Schrijf eerst zelf de kansnotatie op, zonder antwoord.";
                    return "Vul eerst zelf μ en σ in (met de wortel-n-wet).";
                },
                emptyMsg: "Schrijf eerst de kansnotatie op, bijvoorbeeld P(S > 820) =",
                solvedSuffix: "Dit is het juiste antwoord."
            };
            const W = WN_STORIES, VS0 = VER_STORIES;
            APP.EXAMPLES = [
                buildES(CAT_SOM, "sum", 50, 4, 25, null),
                buildES(CAT_SOM, "sum", 150, 12, 8, W[0]),
                buildES(CAT_SOM, "sum", 80, 12, 9, W[3]),

                buildES(CAT_GEM, "mean", 50, 4, 16, null),
                buildES(CAT_GEM, "mean", 200, 9, 36, W[2]),
                buildES(CAT_GEM, "mean", 60, 4, 10, W[1]),

                buildVer(CAT_VER, { mu: 40, sd: 3 }, { mu: 65, sd: 4 }, 1, null),
                buildVer(CAT_VER, { mu: 250, sd: 10 }, { mu: 600, sd: 24 }, 1, VS0[0]),
                buildVer(CAT_VER, { mu: 60, sd: 4 }, { mu: 25, sd: 2 }, 6, VS0[1]),

                buildKans(CAT_KANS, "sum", 50, 4, 16, { type: "gt", a: 820 }, null),
                buildKans(CAT_KANS, "mean", 150, 12, 9, { type: "lt", a: 145 }, W[0]),
                buildKans(CAT_KANS, "sum", 80, 12, 9, { type: "gt", a: 760 }, W[3]),

                buildN(CAT_N, "mean", 12, 1.5, null),
                buildN(CAT_N, "mean", 9, 2, W[2]),
                buildN(CAT_N, "sum", 4, 20, null)
            ];
