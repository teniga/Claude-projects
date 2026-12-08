            /* =================================================================
               6. OPGAVEN 9.2 — DE BINOMIALE VERDELING
               ================================================================= */
            const OPS = { le: ["≤", "\\le"], lt: ["&lt;", "<"], ge: ["≥", "\\ge"], gt: ["&gt;", ">"], eq: ["=", "="] };

            function binomNotation(ev) {
                const X = `<span class="math-var">X</span>`;
                if (ev.type === "range") {
                    const o1 = ev.aIncl ? "≤" : "&lt;", o2 = ev.bIncl ? "≤" : "&lt;";
                    const l1 = ev.aIncl ? "\\le" : "<", l2 = ev.bIncl ? "\\le" : "<";
                    return { html: `P(${ev.a} ${o1} ${X} ${o2} ${ev.b})`, latex: `P(${ev.a}${l1} X${l2} ${ev.b})` };
                }
                return { html: `P(${X} ${OPS[ev.type][0]} ${ev.a})`, latex: `P(X${OPS[ev.type][1]}${ev.a})` };
            }
            // NumWorks kent P(X ≤ a), P(X ≥ a), P(a ≤ X ≤ b) en P(X = a)
            function binomNumWorks(ev, n) {
                let lo, hi;
                if (ev.type === "eq") return { kind: "eq", a: ev.a, lo: ev.a, hi: ev.a };
                if (ev.type === "le") { lo = 0; hi = ev.a; }
                else if (ev.type === "lt") { lo = 0; hi = ev.a - 1; }
                else if (ev.type === "ge") { lo = ev.a; hi = n; }
                else if (ev.type === "gt") { lo = ev.a + 1; hi = n; }
                else { lo = ev.aIncl ? ev.a : ev.a + 1; hi = ev.bIncl ? ev.b : ev.b - 1; }
                if (lo <= 0) return { kind: "le", a: hi, lo: 0, hi };
                if (hi >= n) return { kind: "ge", a: lo, lo, hi: n };
                return { kind: "range", a: lo, b: hi, lo, hi };
            }
            function nwNotation(nw) {
                const X = `<span class="math-var">X</span>`;
                if (nw.kind === "eq") return { html: `P(${X} = ${nw.a})`, latex: `P(X=${nw.a})` };
                if (nw.kind === "le") return { html: `P(${X} ≤ ${nw.a})`, latex: `P(X\\le${nw.a})` };
                if (nw.kind === "ge") return { html: `P(${X} ≥ ${nw.a})`, latex: `P(X\\ge${nw.a})` };
                return { html: `P(${nw.a} ≤ ${X} ≤ ${nw.b})`, latex: `P(${nw.a}\\le X\\le${nw.b})` };
            }
            function binomWords(ev, unit) {
                switch (ev.type) {
                    case "eq": return `precies ${ev.a} ${unit}`;
                    case "le": return `hoogstens ${ev.a} ${unit}`;
                    case "lt": return `minder dan ${ev.a} ${unit}`;
                    case "ge": return `minstens ${ev.a} ${unit}`;
                    case "gt": return `meer dan ${ev.a} ${unit}`;
                    default:
                        if (ev.aIncl && ev.bIncl) return `minstens ${ev.a} en hoogstens ${ev.b} ${unit}`;
                        if (!ev.aIncl && !ev.bIncl) return `meer dan ${ev.a} maar minder dan ${ev.b} ${unit}`;
                        if (ev.aIncl) return `minstens ${ev.a} maar minder dan ${ev.b} ${unit}`;
                        return `meer dan ${ev.a} en hoogstens ${ev.b} ${unit}`;
                }
            }
            function binomRange(n, p, lo, hi) { let s = 0; for (let k = Math.max(0, lo); k <= Math.min(n, hi); k++) s += binomPmf(k, n, p); return s; }
            function nwFormula(nw, n, p) {
                const P = pNum(p);
                if (nw.kind === "eq") return `binompdf(${nw.a}, ${n}, ${P})`;
                if (nw.kind === "le") return `binomcdf(${nw.a}, ${n}, ${P})`;
                if (nw.kind === "ge") return `1 − binomcdf(${nw.a - 1}, ${n}, ${P})`;
                return `binomcdf(${nw.b}, ${n}, ${P}) − binomcdf(${nw.a - 1}, ${n}, ${P})`;
            }
            function nwValueText(v) { return String(+v.toPrecision(7)); }

            const BINOM_STORIES = [
                { icon: "🏀", unit: "keer raak", xdesc: "het aantal keer raak", success: "raak gooien",
                  xspec: { groups: [["raak", "rake", "treffer", "treffers", "gescoord", "scoort", "scores", "score", "erin", "goed", "goede"]], forbid: ["niet", "mis", "gemist", "missers"] },
                  ps: [0.6, 0.65, 0.7, 0.75, 0.8], ns: [10, 20],
                  text: (n, p) => `Een basketballer gooit bij een vrije worp met een kans van ${Math.round(p.value * 100)}% raak. Hij neemt ${n} vrije worpen.` },
                { icon: "📝", unit: "vragen goed", xdesc: "het aantal goede antwoorden", success: "een vraag goed gokken",
                  xspec: { groups: [["goed", "goede", "juist", "juiste", "correct", "correcte", "goedgegokte", "goedgegokt"]], forbid: ["niet", "fout", "foute", "verkeerd", "verkeerde"] },
                  ps: [0.25], ns: [10, 20],
                  text: (n) => `Sanne gokt bij een toets met ${n} meerkeuzevragen. Elke vraag heeft 4 antwoorden, waarvan er precies één goed is.` },
                { icon: "🎲", unit: "zessen", xdesc: "het aantal zessen", success: "een zes gooien", frac: "1/6",
                  xspec: { groups: [["zes", "zessen", "6"]], forbid: ["niet", "geen"] },
                  ps: [1 / 6], ns: [8, 20],
                  text: (n) => `Je gooit ${n} keer met een zuivere dobbelsteen.` },
                { icon: "🌷", unit: "bollen die niet opkomen", xdesc: "het aantal bollen dat niet opkomt", success: "een bol komt niet op",
                  xspec: { groups: [["niet"], ["opkomen", "opkomt", "opgekomen", "opkomende", "op", "uitkomen", "uitkomt", "ontkiemen"]] },
                  ps: [0.05, 0.08, 0.1, 0.12, 0.15], ns: [15, 30],
                  text: (n, p) => `Van een grote partij tulpenbollen komt ${Math.round(p.value * 100)}% niet op. Een tuinier plant ${n} bollen.` },
                { icon: "✈️", unit: "passagiers die niet komen opdagen", xdesc: "het aantal passagiers dat niet komt opdagen", success: "een passagier komt niet opdagen",
                  xspec: { groups: [["niet"], ["opdagen", "opdaagt", "opgedaagd", "komen", "komt", "verschijnen", "verschijnt", "verschenen", "gekomen"]] },
                  ps: [0.04, 0.05, 0.06, 0.08], ns: [25, 40],
                  text: (n, p) => `Van alle passagiers met een ticket komt ${Math.round(p.value * 100)}% niet opdagen. Voor een vlucht zijn ${n} tickets verkocht.` },
                { icon: "🔴", unit: "rode knikkers", xdesc: "het aantal rode knikkers", success: "een rode knikker pakken",
                  xspec: { groups: [["rode", "rood"], ["knikkers", "knikker"]], forbid: ["niet", "geen", "blauwe", "witte", "groene", "gele", "zwarte"] },
                  ps: [0.2, 0.3, 0.4], ns: [8, 15],
                  text: (n, p) => `In een grote vaas is ${Math.round(p.value * 100)}% van de knikkers rood. Je pakt ${n} keer een knikker, steeds met terugleggen.` }
            ];

            function buildBinomProblem(category, n, pObj, ev, story) {
                const p = pObj.value;
                const nw = binomNumWorks(ev, n);
                const target = binomRange(n, p, nw.lo, nw.hi);
                const not = binomNotation(ev);
                const nwN = nwNotation(nw);
                const unit = story ? story.unit : "successen";
                const words = binomWords(ev, unit);
                const useWords = Boolean(story) || category === "In woorden";
                const pT = pText(pObj);
                const rounded = nl(roundTo(target, 3), 3);
                const strictChange = nwN.html !== not.html;
                const X = `<span class="math-var">X</span>`;

                const label = story ? `kans op ${words}` : (useWords ? `n = ${n}, p = ${pT}: kans op ${words}` : `n = ${n}, p = ${pT}: ${not.html}`);
                const equationLatex = story
                    ? `\\text{Kans op ${words}}`
                    : (useWords ? `n=${n},\\ p=${pLatex(pObj)}:\\quad\\text{kans op ${words}}` : `n=${n},\\ p=${pLatex(pObj)}:\\quad ${not.latex}`);
                const storyHtml = story
                    ? `${story.text(n, pObj)} <strong>Bereken de kans op ${words}.</strong> <span style="color:var(--text-soft)">(Rond af op 3 decimalen.)</span>`
                    : "";
                const xdesc = story ? story.xdesc : "het aantal successen";
                const success = story ? story.success : "succes";

                // Mogelijke vergissingen (waarde → uitleg)
                const cands = [];
                const addC = (lo, hi, msg) => { const v = binomRange(n, p, lo, hi); if (Math.abs(v - target) > 1e-9) cands.push({ value: v, msg }); };
                const grensMsg = (k) => `Let op de grens: hoort ${k} er wel of niet bij? Kijk naar de staven in het animatiescherm (stap 3).`;
                if (nw.kind === "eq") {
                    cands.push({ value: binomCdf(nw.a, n, p), msg: `Bij precies ${nw.a} hoort binompdf (P(X = ${nw.a})), niet binomcdf (dat is P(X ≤ ${nw.a})).` });
                } else {
                    addC(nw.lo + 1, nw.hi, grensMsg(nw.lo));
                    addC(nw.lo - 1, nw.hi, grensMsg(nw.lo - 1));
                    addC(nw.lo, nw.hi + 1, grensMsg(nw.hi + 1));
                    addC(nw.lo, nw.hi - 1, grensMsg(nw.hi));
                    if (nw.kind === "ge") cands.push({ value: binomCdf(nw.a, n, p), msg: `Je hebt de verkeerde kant berekend: binomcdf geeft P(X ≤ …). Voor P(X ≥ ${nw.a}) gebruik je 1 − binomcdf(${nw.a - 1}, ${n}, ${pNum(pObj)}) of de knop P(X ≥ a) in de Kansrekenen-app.` });
                    if (nw.kind === "ge") cands.push({ value: 1 - binomCdf(nw.a, n, p), msg: grensMsg(nw.a) + ` 1 − P(X ≤ ${nw.a}) is P(X ≥ ${nw.a + 1}).` });
                }
                cands.push({ value: 1 - target, msg: "Je hebt de andere kant (het complement) berekend. Kijk welke staven bij de vraag horen." });

                const P = {
                    category, n, pObj, ev, nw, target, story: story || null,
                    decimals: 3,
                    ctx: { dist: { type: "binom", n, p }, vars: {} },
                    label, equationLatex, storyHtml,
                    btnHtml: story ? `${story.icon} ${words}` : (useWords ? `n=${n}, p=${pT}: ${words}` : `n=${n}, p=${pT}: ${not.html}`),
                    notationHtml: not.html, nwHtml: nwN.html, words, rounded,
                    eventHint: (v) => {
                        const c = cands.find(cc => Math.abs(cc.value - v) < 1e-9);
                        if (useWords) return (c && c.msg.startsWith("Let op") ? c.msg + " " : "") + `"${words}" schrijf je als ${not.html}.`;
                        return `Neem de kansnotatie uit de opgave over: ${not.html}.`;
                    },
                    valueHint: (v, tol) => { const c = cands.find(cc => Math.abs(cc.value - v) <= Math.max(tol, 1e-9)); return c ? c.msg : ""; }
                };

                const opWord = { eq: "precies", le: "hoogstens", lt: "minder dan", ge: "minstens", gt: "meer dan" }[ev.type];
                P.explanations = [
                    {
                        title: "Stap 1: De opgave",
                        body: story
                            ? `${story.text(n, pObj)} Gevraagd: de kans op ${words}.`
                            : `${X} is binomiaal verdeeld met n = ${n} en p = ${pT}. Gevraagd: ${useWords ? "de kans op " + words : not.html}.`,
                        rule: "Binomiaal: n keer hetzelfde experiment, steeds succes of mislukking, met een vaste kans p op succes."
                    },
                    {
                        title: "Stap 2: Binomiaal herkennen",
                        body: `Succes = ${success}. Er zijn n = ${n} herhalingen en de kans op succes is steeds p = ${pT}. ${X} = ${xdesc} is dus binomiaal verdeeld. Het staafdiagram laat alle kansen P(${X} = k) zien.`,
                        rule: "Controleer: vast aantal herhalingen (n), twee uitkomsten, onafhankelijk, en steeds dezelfde kans p."
                    },
                    {
                        title: "Stap 3: Kansnotatie",
                        body: (useWords ? `"${words}" schrijf je als ${not.html}. ` : `Gevraagd is ${not.html}. `) +
                            (nw.kind === "eq" ? `Alleen de staaf bij ${nw.a} hoort erbij.` : `De staven ${nw.lo} t/m ${nw.hi} horen erbij.`) +
                            (strictChange ? ` De NumWorks kent alleen ≤ en ≥, dus ${not.html} = ${nwN.html}.` : ""),
                        rule: "hoogstens = ≤, minstens = ≥, minder dan = <, meer dan = >. Bij < en > hoort de grens er níet bij!"
                    },
                    {
                        title: "Stap 4: NumWorks & antwoord",
                        body: `Kansrekenen-app → Binomiale verdeling → n = ${n}, p = ${pNum(pObj)} → Volgende → kies het symbool voor ${nwKindText(nw)} en vul ${nw.kind === "range" ? nw.a + " en " + nw.b : nw.a} in. De NumWorks geeft ${nwValueText(target)}, dus ${not.html} ≈ <strong>${rounded}</strong>. Of in de Rekenen-app: ${nwFormula(nw, n, pObj)}.`,
                        hiddenBody: `Kansrekenen-app → Binomiale verdeling → n = ${n}, p = ${pNum(pObj)} → Volgende. Kies daarna zelf het juiste symbool, vul de grens in, lees de uitkomst af en rond af op 3 decimalen.`,
                        rule: "Schrijf altijd de kansnotatie op en rond af op 3 decimalen."
                    }
                ];
                P.banners = [
                    [],
                    [`${X} = ${xdesc}`, `n = ${n} &nbsp;•&nbsp; p = ${pT}`, `<strong>${X} is binomiaal verdeeld</strong>`],
                    (useWords ? [`"${words}" → <strong>${not.html}</strong>`] : [`Gevraagd: <strong>${not.html}</strong>`])
                        .concat(strictChange ? [`NumWorks-vorm: ${not.html} = <strong>${nwN.html}</strong>`] : [])
                        .concat([nw.kind === "eq" ? `Staaf ${nw.a}` : `Staven ${nw.lo} t/m ${nw.hi}`]),
                    [`NumWorks (Kansrekenen): ${nwN.html} = ${nwValueText(target)}`,
                     `<span style="color:var(--text-soft)">of Rekenen-app: ${nwFormula(nw, n, pObj)}</span>`,
                     `<strong style="color: var(--emerald-dark);">${not.html} ≈ ${rounded}</strong>`]
                ];
                // Parameters die de leerling na de kansnotatie invult (n = …, p = …)
                const parseNum = (str) => {
                    let t = String(str).replace(/\s+/g, "").replace(",", ".");
                    const pctSign = t.endsWith("%"); if (pctSign) t = t.slice(0, -1);
                    let v;
                    if (/^\d+\/\d+$/.test(t)) { const [x, y] = t.split("/").map(Number); v = y ? x / y : NaN; }
                    else v = /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : NaN;
                    return { v: pctSign ? v / 100 : v, pctSign, raw: v };
                };
                P.paramSpec = {
                    fields: [{ label: "n", labelHtml: '<span class="math-var">n</span>' }, { label: "p", labelHtml: '<span class="math-var">p</span>' }],
                    askMsg: "Goed opgeschreven! Vul nu de parameters in die je op de NumWorks gebruikt: n = … en p = …",
                    nextMsg: `Bekijk nu in het animatiescherm hoe je dit invult op de NumWorks. Schrijf daarna het antwoord op: ${not.html} ≈ … (afgerond op 3 decimalen).`,
                    check: (vals) => {
                        const nv = parseNum(vals[0]), pv = parseNum(vals[1]);
                        if (!Number.isFinite(nv.v)) return { status: "wrong", msg: "Vul bij n een getal in: het aantal herhalingen." };
                        if (!Number.isFinite(pv.v)) return { status: "wrong", msg: "Vul bij p een getal in, bijvoorbeeld 0,3 of 1/6." };
                        if (Math.abs(nv.v - p) < 1e-9 && Math.abs(pv.v - n) < 1e-9) return { status: "wrong", msg: "Je hebt n en p omgewisseld: n is het aantal herhalingen, p de kans op succes." };
                        if (Math.abs(nv.v - n) > 1e-9) return { status: "wrong", msg: "n klopt niet. n is het aantal keer dat het experiment wordt herhaald. Kijk nog eens in de opgave." };
                        if (pv.pctSign || pv.v > 1) {
                            const asP = pv.pctSign ? pv.v : pv.v / 100;
                            if (Math.abs(asP - p) < 1e-9) return { status: "wrong", msg: `p is een kans: schrijf ${pText(pObj)} in plaats van een percentage.` };
                            return { status: "wrong", msg: "p is een kans en ligt dus tussen 0 en 1." };
                        }
                        if (Math.abs(pv.v - p) < 1e-9) return { status: "ok" };
                        if (pObj.frac && Math.abs(pv.v - p) < 0.0006) return { status: "typo", msg: `Let op: p = ${pObj.frac} is exact. Met het afgeronde getal ${nl(pv.v)} wordt de uitkomst iets minder nauwkeurig.` };
                        if (Math.abs(pv.v - (1 - p)) < 1e-9) return { status: "wrong", msg: `Dat is de kans op een mislukking. p is de kans op succes (${success}).` };
                        return { status: "wrong", msg: `p klopt niet. p is de kans op succes (${success}) bij één keer.` };
                    }
                };
                if (story && story.xspec) P.xCheck = (txt) => checkXDescription(txt, Object.assign({ success: story.success }, story.xspec));
                P.explanations[3].valueBody = `De NumWorks geeft ${nwValueText(target)}. Rond dit zelf af op 3 decimalen en schrijf op: ${not.html} ≈ …`;
                P.bannersValue = [null, null, null, P.banners[3].slice(0, 2).concat([`Rond nu zelf af en schrijf op: ${not.html} ≈ … (3 decimalen)`])];
                P.explanations[1].noParamsBody = `Succes = ${success}. ${X} = ${xdesc}. Hoeveel herhalingen zijn er (n) en hoe groot is de kans op succes per keer (p)? Die vul je straks zelf in.`;
                P.bannersNoParams = [null, [`${X} = ${xdesc}`, `n = ? &nbsp;•&nbsp; p = ? <span style="color:var(--text-soft)">(vul je zelf in)</span>`, `<strong>${X} is binomiaal verdeeld</strong>`], null, null];
                // Zo staat de uitwerking in het schrift
                P.notebook = (story ? [`${X} is aantal ${story.unit}`] : [])
                    .concat([`${X} is <strong>binomiaal</strong> verdeeld met n = ${n} en p = ${pT}`,
                             `${not.html}${nwN.html !== not.html ? " = " + nwN.html : ""} ≈ ${rounded}`]);
                P.bannersHidden = [null, null, null, [`Kansrekenen-app → Binomiale verdeling: n = ${n}, p = ${pNum(pObj)} → Volgende`, `Kies nu zelf het juiste symbool en vul de grens in`, `Lees de uitkomst af en schrijf zelf op: ${not.html} ≈ … (3 decimalen)`]];
                P.isNwReady = (ast) => {
                    if (containsNode(ast, nd => nd.op === "func")) return true;
                    if (ast.op !== "prob") return false;
                    const e = ast.event;
                    return Boolean(e.eq) || ((!e.lo || e.loIncl) && (!e.hi || e.hiIncl));
                };
                P.nwNeededMsg = `Goed! De NumWorks kent alleen ≤ en ≥. Schrijf er nu de vorm achter die je op de NumWorks invult: ${not.html} = ${nwN.html} =`;
                return P;
            }

            function nwKindText(nw) {
                return nw.kind === "eq" ? "P(X = a)" : nw.kind === "le" ? "P(X ≤ a)" : nw.kind === "ge" ? "P(X ≥ a)" : "P(a ≤ X ≤ b)";
            }

            function pickK(n, p, lo, hi) {
                const mu = n * p, sd = Math.sqrt(n * p * (1 - p));
                const k = Math.round(mu + (Math.random() * 2 - 1) * Math.max(1, sd));
                return Math.max(lo, Math.min(hi, k));
            }

            function generateBinom(categoryChoice, mode) {
                const cats = ["P(X = k)", "P(X ≤ k)", "Omzetten", "Tussen twee grenzen", "In woorden"];
                const cat = categoryChoice === "mixed" ? randChoice(cats) : categoryChoice;
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                for (let tries = 0; tries < 60; tries++) {
                    let n, pObj, story = null;
                    if (useStory) {
                        story = randChoice(BINOM_STORIES);
                        n = randInt(story.ns[0], story.ns[1]);
                        pObj = story.frac ? { value: 1 / 6, frac: story.frac } : { value: randChoice(story.ps) };
                    } else {
                        n = randInt(8, 25);
                        pObj = { value: randChoice([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.7, 0.8]) };
                    }
                    const p = pObj.value;
                    let ev;
                    const typ = cat === "P(X = k)" ? "eq" : cat === "P(X ≤ k)" ? "le"
                        : cat === "Omzetten" ? randChoice(["lt", "ge", "gt"])
                        : cat === "Tussen twee grenzen" ? "range"
                        : randChoice(["eq", "le", "lt", "ge", "gt", "range"]);
                    if (typ === "range") {
                        const a = pickK(n, p, 1, n - 3);
                        const b = Math.min(n - 1, a + randInt(4, Math.max(5, Math.round(Math.sqrt(n * p * (1 - p)) * 2.5))));
                        ev = { type: "range", a, b, aIncl: Math.random() < 0.5, bIncl: Math.random() < 0.5 };
                        // Na het omzetten moeten er minstens 3 staven overblijven (dus niet P(4 ≤ X ≤ 4))
                        const lo = ev.aIncl ? a : a + 1, hi = ev.bIncl ? b : b - 1;
                        if (hi - lo < 2) continue;
                    } else {
                        ev = { type: typ, a: pickK(n, p, 2, n - 2) };
                    }
                    const P = buildBinomProblem(cat, n, pObj, ev, story);
                    if (P.target > 0.02 && P.target < 0.98 && P.nw.lo <= P.nw.hi && (typ !== "range" || P.nw.hi - P.nw.lo >= 2)) return P;
                }
                return buildBinomProblem(cat, 10, { value: 0.3 }, { type: "le", a: 3 }, null);
            }

            function parseCustomBinom(latex) {
                let s;
                try { s = normalizeFormulaLatex(latex); } catch (e) { return null; }
                const nm = s.match(/n=(\d+)/);
                let pObj = null;
                const pf = s.match(/p=\\frac\{(\d+)\}\{(\d+)\}/) || s.match(/p=(\d+)\/(\d+)/);
                if (pf) pObj = { value: +pf[1] / +pf[2], frac: `${pf[1]}/${pf[2]}` };
                else {
                    const pd = s.match(/p=(\d*[.,]?\d+)/);
                    if (pd) pObj = { value: parseFloat(pd[1].replace(",", ".")) };
                }
                const pi = s.indexOf("P(");
                if (!nm || !pObj || pi < 0) return null;
                let depth = 0, end = -1;
                for (let i = pi + 1; i < s.length; i++) {
                    if (s[i] === "(") depth++;
                    else if (s[i] === ")") { depth--; if (depth === 0) { end = i; break; } }
                }
                if (end < 0) return null;
                const n = +nm[1];
                if (!(n >= 2 && n <= 60) || !(pObj.value > 0 && pObj.value < 1)) return null;
                try {
                    const node = parseChain(s.slice(pi, end + 1))[0].ast;
                    if (node.op !== "prob") return null;
                    const e = node.event, num = x => (x ? evalAst(x, { vars: {} }) : null);
                    const lo = num(e.lo), hi = num(e.hi), eq = num(e.eq);
                    const isInt = v => v === null || (Number.isInteger(v) && v >= 0 && v <= n);
                    if (![lo, hi, eq].every(isInt)) return null;
                    let ev;
                    if (eq !== null) ev = { type: "eq", a: eq };
                    else if (lo !== null && hi !== null) ev = { type: "range", a: lo, b: hi, aIncl: e.loIncl, bIncl: e.hiIncl };
                    else if (hi !== null) ev = { type: e.hiIncl ? "le" : "lt", a: hi };
                    else ev = { type: e.loIncl ? "ge" : "gt", a: lo };
                    const P = buildBinomProblem("Eigen invoer", n, pObj, ev, null);
                    return P.nw.lo <= P.nw.hi ? P : null;
                } catch (e) { return null; }
            }

            // ---------- Animatiescherm ----------
            function questionChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                if (P.story || P.category === "In woorden") {
                    const extra = P.story ? [] : [ctx.chipBox([{ html: `n = ${P.n}`, type: "num" }], { animCls: a }), ctx.chipBox([{ html: `p = ${pText(P.pObj)}`, type: "num" }], { animCls: a })];
                    return extra.concat([ctx.chipBox([{ html: `kans op ${P.words}`, type: "group" }], { badge: "gevraagd", animCls: a })]);
                }
                return [
                    ctx.chipBox([{ html: `n = ${P.n}`, type: "num" }], { animCls: a }),
                    ctx.chipBox([{ html: `p = ${pText(P.pObj)}`, type: "num" }], { animCls: a }),
                    ctx.chipBox([{ html: `${P.notationHtml} = ?`, type: "group" }], { badge: "gevraagd", animCls: a })
                ];
            }
            function binomParamChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                return [
                    ctx.chipBox([{ html: `<span class="math-var">${P.v || "X"}</span> = ${P.story ? P.story.xdesc : "aantal successen"}`, type: "var1" }], { animCls: a }),
                    ctx.chipBox([{ html: `n = ${ctx.hideParams ? "?" : P.n}`, type: "num" }], { animCls: a }),
                    ctx.chipBox([{ html: `p = ${ctx.hideParams ? "?" : pText(P.pObj)}`, type: "num" }], { animCls: a })
                ];
            }
            function colorBars(chart, lo, hi, P, animate, ctx, startMs) {
                const list = [];
                chart.bars.forEach((b, k) => { if (k >= lo && k <= hi) list.push(b); });
                if (!animate) { list.forEach(b => b.setAttribute("fill", "#6366f1")); return list.length; }
                list.forEach((b, i) => ctx.schedule(() => {
                    b.setAttribute("fill", "#6366f1");
                    if (!ctx.silent && i % 3 === 0) ctx.Sound.ping(Math.min(6, i / 3));
                }, startMs + i * 55));
                return list.length;
            }

            function renderBinomPrev(P, k, ctx) {
                const boxes = k === 0 ? questionChips(P, ctx, false)
                    : k === 1 ? binomParamChips(P, ctx, false)
                    : [ctx.chipBox([{ html: P.nwHtml, type: "var1" }], { animCls: "none" })];
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            function renderBinomStep(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);

                if (k === 0) {
                    col.appendChild(chipsRow(ctx, questionChips(P, ctx, true)));
                    return;
                }
                if (k === 1) {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    col.appendChild(chipsRow(ctx, binomParamChips(P, ctx, true)));
                    const chart = buildBinomChart(P.n, P.pObj.value);
                    chart.bars.forEach(b => { b.style.opacity = "0"; });
                    col.appendChild(chart.svg);
                    chart.bars.forEach((b, i) => ctx.schedule(() => { b.style.opacity = "1"; }, 300 + i * Math.min(45, 900 / chart.bars.length)));
                    return;
                }
                if (k === 2) {
                    const items = [];
                    if (P.story || P.category === "In woorden") items.push(ctx.chipBox([{ html: P.words, type: "group" }], { badge: "woorden", animCls: "anim-enter" }), ctx.dot("→"));
                    items.push(ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { badge: "kansnotatie", animCls: "anim-enter" }));
                    const row = chipsRow(ctx, items);
                    col.appendChild(row);
                    const chart = buildBinomChart(P.n, P.pObj.value);
                    col.appendChild(chart.svg);
                    const cnt = colorBars(chart, P.nw.lo, P.nw.hi, P, true, ctx, 500);
                    const after = 500 + cnt * 55 + 250;
                    if (P.nwHtml !== P.notationHtml) {
                        ctx.schedule(() => {
                            row.appendChild(ctx.dot("="));
                            row.appendChild(ctx.chipBox([{ html: P.nwHtml, type: "var2" }], { badge: "NumWorks-vorm", animCls: "anim-flip" }));
                        }, after);
                    }
                    return;
                }
                // k === 3: NumWorks (Kansrekenen-app), daarna pas het antwoord
                if (ctx.hideCalc) {
                    nwParamsOnly(ctx, col, "Binomiale verdeling", [
                        { sym: "n", desc: "Aantal proeven", val: String(P.n) },
                        { sym: "p", desc: "Kans op succes", val: pNum(P.pObj) }
                    ], null, `${P.notationHtml} ≈ …`, "kies zelf het symbool en de grens op je NumWorks");
                    return;
                }
                const reveal = ctx.progressive();
                const nw = P.nw;
                const ps = nwParamScreen("Binomiale verdeling", [
                    { sym: "n", desc: "Aantal proeven", val: String(P.n) },
                    { sym: "p", desc: "Kans op succes", val: pNum(P.pObj) }
                ]);
                col.appendChild(ps.el);
                ps.select(0);
                ctx.schedule(() => ps.fill(0), 450);
                ctx.schedule(() => { ps.select(1); ps.fill(1); if (!ctx.silent) ctx.Sound.step(); }, 1000);
                ctx.schedule(() => { ps.select(2); }, 1550);
                let cs = null, chart = null;
                ctx.schedule(() => {
                    if (!ctx.silent) ctx.Sound.step();
                    col.innerHTML = "";
                    chart = nwBinomChart(P.n, P.pObj.value);
                    cs = nwCalcScreen("Binomiale verdeling", `n = ${P.n} p = ${pNum(P.pObj)}`, nw.kind, chart.svg, ["le", "range", "ge", "eq"]);
                    cs.setOpen(true);
                    col.appendChild(cs.el);
                }, 2150);
                ctx.schedule(() => { cs.setOpen(false); cs.fillInputs(nw.a, nw.kind === "range" ? nw.b : undefined); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                ctx.schedule(() => { cs.setResult(ctx.hideCalc ? "?" : nwValueText(P.target)); chart.highlight(nw.lo, nw.hi); if (!ctx.silent) ctx.Sound.ping(4); reveal(); reveal(); }, 3700);
                ctx.schedule(() => {
                    reveal();
                    if (ctx.hideAnswer) {
                        col.appendChild(ctx.chipBox([{ html: `${P.notationHtml} ≈ …`, type: "one" }], { badge: "rond nu zelf af en schrijf het antwoord op", animCls: "anim-enter" }));
                    } else {
                        if (!ctx.silent) ctx.Sound.success();
                        col.appendChild(ctx.chipBox([{ html: `${P.notationHtml} ≈ ${P.rounded}`, type: "var1" }], { badge: `antwoord (${P.decimals} decimalen)`, animCls: "anim-enter" }));
                    }
                }, 4500);
            }

            const APP = {
                categories: [
                    { name: "P(X = k)", icon: "🎯", cls: "bg-slate-50 border-slate-200" },
                    { name: "P(X ≤ k)", icon: "📉", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Omzetten", icon: "🔁", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Tussen twee grenzen", icon: "↔️", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "In woorden", icon: "💬", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generateBinom,
                parseCustom: parseCustomBinom,
                customError: "Voer n, p en een kans in, bijvoorbeeld n = 10, p = 0.3, P(X ≥ 4) of n = 12, p = 1/6, P(2 ≤ X ≤ 5).",
                renderStep: renderBinomStep,
                renderPrev: renderBinomPrev,
                autoplayExtra: (P, k) => k === 1 ? 1200 : k === 2 ? 900 + (P.nw.hi - P.nw.lo + 1) * 55 : k === 3 ? 4300 : 300,
                checkStep: (raw, P, q) => checkNotationStep(raw, P, q),
                maxUnlocked: (P, q) => q.calcShown ? 3 : q.steps.length > 0 ? 2 : (!P.xCheck || q.xdef) ? 1 : 0,
                lockHint: (P, q, k) => k === 1 ? "Vul eerst zelf in wat X telt: X is aantal …"
                    : k === 2 ? "Schrijf eerst zelf de kansnotatie op, zonder antwoord."
                    : (q.steps.length ? "Vul eerst zelf n en p in." : "Schrijf eerst de kansnotatie op en vul daarna n en p in."),
                emptyMsg: "Schrijf eerst de kansnotatie op zonder antwoord, bijvoorbeeld P(X < 4) = P(X ≤ 3) =",
                solvedSuffix: "Dit is de juiste kans, afgerond op 3 decimalen."
            };
            APP.EXAMPLES = [
                buildBinomProblem("P(X = k)", 10, { value: 0.3 }, { type: "eq", a: 3 }, null),
                buildBinomProblem("P(X = k)", 20, { value: 0.5 }, { type: "eq", a: 12 }, null),
                buildBinomProblem("P(X = k)", 12, { value: 1 / 6, frac: "1/6" }, { type: "eq", a: 2 }, BINOM_STORIES[2]),

                buildBinomProblem("P(X ≤ k)", 10, { value: 0.3 }, { type: "le", a: 3 }, null),
                buildBinomProblem("P(X ≤ k)", 15, { value: 0.4 }, { type: "le", a: 5 }, null),
                buildBinomProblem("P(X ≤ k)", 20, { value: 0.25 }, { type: "le", a: 4 }, BINOM_STORIES[1]),

                buildBinomProblem("Omzetten", 10, { value: 0.3 }, { type: "ge", a: 4 }, null),
                buildBinomProblem("Omzetten", 12, { value: 0.5 }, { type: "lt", a: 5 }, null),
                buildBinomProblem("Omzetten", 15, { value: 0.7 }, { type: "gt", a: 11 }, BINOM_STORIES[0]),

                buildBinomProblem("Tussen twee grenzen", 20, { value: 0.4 }, { type: "range", a: 6, b: 10, aIncl: true, bIncl: true }, null),
                buildBinomProblem("Tussen twee grenzen", 15, { value: 0.3 }, { type: "range", a: 2, b: 7, aIncl: false, bIncl: false }, null),
                buildBinomProblem("Tussen twee grenzen", 25, { value: 0.1 }, { type: "range", a: 2, b: 5, aIncl: true, bIncl: false }, BINOM_STORIES[3]),

                buildBinomProblem("In woorden", 10, { value: 0.3 }, { type: "le", a: 2 }, null),
                buildBinomProblem("In woorden", 20, { value: 0.6 }, { type: "gt", a: 14 }, null),
                buildBinomProblem("In woorden", 30, { value: 0.05 }, { type: "ge", a: 3 }, BINOM_STORIES[4])
            ];
