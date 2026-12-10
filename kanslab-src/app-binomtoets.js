            /* =================================================================
               6. OPGAVEN 11.4 — BINOMIALE TOETSEN
                  hypothesen over p, overschrijdingskans (eenzijdig/tweezijdig), kritiek gebied
               ================================================================= */
            const CAT_BH = "Hypothesen en X";
            const CAT_BP = "Overschrijdingskans";
            const CAT_B2 = "Tweezijdig toetsen";
            const CAT_BK = "Kritiek gebied";

            const BT_STORIES = [
                { icon: "🪙", p0s: [{ v: 0.5 }], ns: [20, 25, 30, 40, 50], sides: ["gt", "lt", "ne"],
                  claim: () => "Een munt is zuiver als de kans op kop 0,5 is.",
                  susp: { gt: "Daan vermoedt dat zijn munt vaker op kop valt.", lt: "Iris vermoedt dat haar munt minder vaak op kop valt.", ne: "Sem wil onderzoeken of zijn munt zuiver is." },
                  h1: { gt: () => "de munt vaker op kop valt", lt: () => "de munt minder vaak op kop valt", ne: () => "de munt niet zuiver is" },
                  h0: () => "de munt zuiver is",
                  obs: (n, k) => `Er wordt ${n} keer met de munt gegooid; ${k} keer valt er kop.`, xUnit: "keer kop",
                  groups: [["kop", "koppen"]], forbid: ["munt", "munten"], xMsg: "X telt hoe vaak er kop valt." },
                { icon: "🎲", p0s: [{ v: 1 / 6, frac: "1/6" }], ns: [30, 36, 48, 60], sides: ["gt", "ne"],
                  claim: () => "Bij een zuivere dobbelsteen is de kans op een zes 1/6.",
                  susp: { gt: "Lotte vermoedt dat haar dobbelsteen vaker zes geeft.", ne: "Een spelfabrikant controleert of een dobbelsteen zuiver is wat het aantal zessen betreft." },
                  h1: { gt: () => "de dobbelsteen vaker zes geeft", ne: () => "de kans op een zes afwijkt van 1/6" },
                  h0: () => "de kans op een zes 1/6 is",
                  obs: (n, k) => `Er wordt ${n} keer gegooid; ${k} keer valt er een zes.`, xUnit: "zessen",
                  groups: [["zes", "zessen", "6"]], forbid: ["geen", "niet"], xMsg: "X telt het aantal zessen." },
                { icon: "💊", p0s: [{ v: 0.6 }, { v: 0.7 }, { v: 0.5 }], ns: [20, 25, 30, 40], sides: ["gt"],
                  claim: (p) => `Een bestaand medicijn helpt bij ${Math.round(p * 100)}% van de patiënten.`,
                  susp: { gt: "Een fabrikant claimt dat zijn nieuwe medicijn bij meer patiënten helpt." },
                  h1: { gt: (p) => `het nieuwe medicijn bij meer dan ${Math.round(p * 100)}% van de patiënten helpt` },
                  h0: (p) => `het nieuwe medicijn bij ${Math.round(p * 100)}% van de patiënten helpt`,
                  obs: (n, k) => `Van ${n} patiënten die het nieuwe medicijn krijgen, worden er ${k} beter.`, xUnit: "patiënten die beter worden",
                  groups: [["patienten", "patient", "mensen", "personen"], ["beter", "geholpen", "genezen", "geneest", "helpt", "werkt"]], forbid: ["niet"], xMsg: "X telt het aantal patiënten dat beter wordt." },
                { icon: "🌱", p0s: [{ v: 0.9 }, { v: 0.85 }, { v: 0.8 }], ns: [30, 40, 50], sides: ["lt"],
                  claim: (p) => `Volgens de verpakking kiemt ${Math.round(p * 100)}% van de zaadjes.`,
                  susp: { lt: "Een tuinier vermoedt dat er minder zaadjes kiemen." },
                  h1: { lt: (p) => `minder dan ${Math.round(p * 100)}% van de zaadjes kiemt` },
                  h0: (p) => `${Math.round(p * 100)}% van de zaadjes kiemt`,
                  obs: (n, k) => `Van ${n} gezaaide zaadjes kiemen er ${k}.`, xUnit: "zaadjes dat kiemt",
                  groups: [["zaadjes", "zaadje", "zaden", "zaad"], ["kiemt", "kiemen", "ontkiemt", "ontkiemen", "opkomt", "opkomen", "gekiemd"]], forbid: ["niet"], xMsg: "X telt het aantal zaadjes dat kiemt." },
                { icon: "🏭", p0s: [{ v: 0.1 }, { v: 0.08 }, { v: 0.05 }], ns: [50, 60, 80, 100], sides: ["lt", "gt"],
                  claim: (p) => `Een machine maakt ${Math.round(p * 100)}% defecte onderdelen.`,
                  susp: { lt: "Na onderhoud zou de machine minder defecte onderdelen maken.", gt: "De chef vermoedt dat de machine sinds kort meer defecte onderdelen maakt." },
                  h1: { lt: (p) => `de machine minder dan ${Math.round(p * 100)}% defecte onderdelen maakt`, gt: (p) => `de machine meer dan ${Math.round(p * 100)}% defecte onderdelen maakt` },
                  h0: (p) => `de machine ${Math.round(p * 100)}% defecte onderdelen maakt`,
                  obs: (n, k) => `In een steekproef van ${n} onderdelen zijn er ${k} defect.`, xUnit: "defecte onderdelen",
                  groups: [["defect", "defecte", "kapot", "kapotte", "stuk", "afgekeurd", "afgekeurde"]], forbid: ["goed", "goede", "niet"], xMsg: "X telt het aantal defecte onderdelen." },
                { icon: "🗳️", p0s: [{ v: 0.3 }, { v: 0.4 }, { v: 0.25 }], ns: [40, 50, 60, 80], sides: ["ne", "gt", "lt"],
                  claim: (p) => `Vorig jaar was ${Math.round(p * 100)}% van de leerlingen lid van een sportclub.`,
                  susp: { ne: "De gymsectie wil weten of dat percentage dit jaar veranderd is.", gt: "De gymsectie vermoedt dat het percentage dit jaar hoger is.", lt: "De gymsectie vermoedt dat het percentage dit jaar lager is." },
                  h1: { ne: (p) => `het percentage leden is veranderd`, gt: (p) => `meer dan ${Math.round(p * 100)}% van de leerlingen lid is`, lt: (p) => `minder dan ${Math.round(p * 100)}% van de leerlingen lid is` },
                  h0: (p) => `${Math.round(p * 100)}% van de leerlingen lid is`,
                  obs: (n, k) => `Van ${n} willekeurig gekozen leerlingen zijn er ${k} lid.`, xUnit: "leerlingen dat lid is",
                  groups: [["leden", "lid", "sportclub", "sportclubleden", "leerlingen"]], forbid: ["niet", "geen"], xMsg: "X telt het aantal leerlingen dat lid is van een sportclub." }
            ];

            const pTxtOf = (pObj) => pObj.frac ? pObj.frac : nl(pObj.v);

            function xFormBinom(st) {
                return {
                    id: "xdef", phase: "pre", tag: "X", badge: "X benoemd",
                    promptHtml: "Schrijf eerst op wat X telt.",
                    modelHtml: `${VX} is het aantal ${st.xUnit}`,
                    fields: [{ type: "text", labelHtml: `${VX} is het aantal`, width: "flex-1 min-w-[200px]", placeholder: "…………" }],
                    check: (vals) => {
                        const r = h11TextCheck(vals[0], { groups: st.groups, forbid: st.forbid, strip: /^(x\s+is\s+)?(het\s+)?(aantal\s+)?/, emptyMsg: "Vul in wat X telt: X is het aantal …", wrongMsg: `Dat klopt nog niet. ${st.xMsg.replace("X telt", "Wat telt X?")} ` });
                        if (r.status === "wrong" && st.forbid && st.forbid.length) return { status: "wrong", msg: `Wat telt X precies? Denk aan het "succes" in deze opgave.` };
                        return r;
                    },
                    summaryHtml: (vals) => `${VX} is het aantal ${String(vals[0]).replace(/[<>&]/g, "").replace(/^\s*(x\s+is\s+)?(het\s+)?(aantal\s+)?/i, "")}`,
                    askMsg: "Stel nu de hypothesen op."
                };
            }

            function binomParamSpec(n, pObj, nextMsg) {
                const p = pObj.v;
                return {
                    fields: [{ label: "n", labelHtml: '<span class="math-var">n</span>' }, { label: "p", labelHtml: '<span class="math-var">p</span>' }],
                    askMsg: `Goed opgeschreven! Vul nu de parameters in die je op de NumWorks gebruikt: n = … en p = … (p uit ${H0}).`,
                    nextMsg,
                    check: (vals) => {
                        const nv = h11Num(vals[0]), pv = h11Num(vals[1]);
                        if (!Number.isFinite(nv.v)) return { status: "wrong", msg: "Vul bij n een getal in: het aantal herhalingen." };
                        if (!Number.isFinite(pv.v)) return { status: "wrong", msg: "Vul bij p een getal in, bijvoorbeeld 0,3 of 1/6." };
                        if (Math.abs(nv.v - p) < 1e-9 && Math.abs(pv.v - n) < 1e-9) return { status: "wrong", msg: "Je hebt n en p omgewisseld." };
                        if (Math.abs(nv.v - n) > 1e-9) return { status: "wrong", msg: "n klopt niet. n is het aantal keer dat het experiment wordt herhaald (de steekproefgrootte)." };
                        if (pv.v > 1 || pv.pct) return { status: "wrong", msg: `p is een kans: schrijf ${pTxtOf(pObj)}.` };
                        if (Math.abs(pv.v - p) < 1e-9) return { status: "ok" };
                        if (pObj.frac && Math.abs(pv.v - p) < 0.0006) return { status: "typo", msg: `Let op: p = ${pObj.frac} is exact. Gebruik op de NumWorks liever ${pObj.frac}.` };
                        return { status: "wrong", msg: `p klopt niet. Je rekent "onder ${H0}", dus p is de kans uit ${H0} (p = ${pTxtOf(pObj)}), niet de fractie uit de steekproef.` };
                    }
                };
            }

            // P(X ≥ k) of P(X ≤ k)
            const tailUp = (k, n, p) => 1 - binomCdf(k - 1, n, p);
            const tailLo = (k, n, p) => binomCdf(k, n, p);
            // Grens van het kritieke gebied: rechts kleinste g met P(X ≥ g) ≤ α, links grootste g met P(X ≤ g) ≤ α
            function binomKG(n, p, side, a) {
                if (side === "gt") { for (let g = 0; g <= n; g++) if (tailUp(g, n, p) <= a + 1e-12) return g; return null; }
                for (let g = n; g >= 0; g--) if (tailLo(g, n, p) <= a + 1e-12) return g;
                return null;
            }

            // spec: { method: "p"|"kg", n, pObj, side, alpha, obs, story, alphaPct }
            function buildBinomToets(category, spec) {
                const { method, n, pObj, side, alpha, obs } = spec;
                const p = pObj.v, pT = pTxtOf(pObj);
                const st = spec.story || null;
                const two = side === "ne";
                const aEff = two ? alpha / 2 : alpha;
                const upper = side === "gt" || (two && obs > n * p);
                const alphaTxt = spec.alphaPct ? `${nl(roundTo(alpha * 100, 4))}%` : nl(alpha);
                const h1Text = st ? st.h1[side](p) : `p ${side === "gt" ? "groter is dan" : side === "lt" ? "kleiner is dan" : "afwijkt van"} ${pT}`;
                const h0Text = st ? st.h0(p) : `p = ${pT}`;
                const obsHtml = `${VX} = ${obs}`;
                const alphaSentence = spec.alphaPct ? `Toets met een significantieniveau van ${alphaTxt}.` : `Neem α = ${alphaTxt}.`;
                const task = method === "kg" ? "<strong>Bepaal het kritieke gebied en voer de toets uit.</strong>" : "<strong>Voer de toets uit met de overschrijdingskans.</strong>";
                const storyHtml = st
                    ? `${st.claim(p)} ${st.susp[side]} ${st.obs(n, obs)} ${alphaSentence} ${task}`
                    : `${VX} is binomiaal verdeeld met n = ${n}. Toets ${H0}: p = ${pT} tegen ${H1}: p ${REL_H[side]} ${pT}. De waarneming is ${obsHtml}. ${alphaSentence} ${task}`;
                const lab = method === "kg" ? "kritiek gebied" : "overschrijdingskans";
                const P = {
                    category, method, n, pObj, p, valTxt: pT, side, alpha, obs, story: st, two, aEff, upper, binom: true,
                    probVar: "X", decimals: 3, label: st ? `${st.icon} ${lab}${two ? " (tweezijdig)" : ""}` : `n = ${n}, ${H1}: p ${REL_H[side]} ${pT}, X = ${obs}: ${lab}`,
                    storyHtml, equationLatex: "\\text{Toets}", obsHtml, h1Text, h0Text,
                    ctx: { dist: { type: "binom", n, p }, vars: {} }
                };
                P.btnHtml = P.label;
                P.forms = (st ? [xFormBinom(st)] : []).concat([hypForm({
                    param: "p", value: p, side, alpha, valTxt: pObj.frac,
                    relHint: st ? `Lees nog eens: "${st.susp[side]}"` : "",
                    askMsg: method === "kg"
                        ? `Schrijf nu de ongelijkheid op voor de grens g van het kritieke gebied: P(${VX} ${side === "gt" ? "≥" : "≤"} <span class="math-var">g</span>) ≤ ${nl(alpha)}.`
                        : `Schrijf nu de overschrijdingskans op als kansnotatie, zonder antwoord: de kans op ${obs} of nog ${upper ? "meer" : "minder"}.`,
                    animStep: 1
                })]);
                const hypLine = `${H0}: p = ${pT} &nbsp; ${H1}: p ${REL_H[side]} ${pT} &nbsp; α = ${nl(alpha)}`;
                const distLine = `Onder ${H0}: ${VX} is <strong>binomiaal</strong> verdeeld met n = ${n} en p = ${pT}`;

                if (method === "p") {
                    const pval = upper ? tailUp(obs, n, p) : tailLo(obs, n, p);
                    const notH = `P(${VX} ${upper ? "≥" : "≤"} ${obs})`;
                    const rounded = nl(roundTo(pval, 3), 3);
                    Object.assign(P, { target: pval, pval, rounded, notationHtml: notH, nwHtml: notH, lo: upper ? obs : 0, hi: upper ? n : obs });
                    const wrongs = [];
                    const addW = (v, msg) => { if (Math.abs(v - pval) > 1e-9) wrongs.push({ value: v, msg }); };
                    if (upper) {
                        addW(tailUp(obs + 1, n, p), `Let op de grens: bij "${obs} of meer" hoort ${obs} er zelf ook bij. P(${VX} &gt; ${obs}) = P(${VX} ≥ ${obs + 1}) is te klein.`);
                        addW(binomCdf(obs, n, p), `Je hebt de verkeerde kant berekend. De overschrijdingskans is de kans op ${obs} of méér: P(${VX} ≥ ${obs}) = 1 − P(${VX} ≤ ${obs - 1}).`);
                        addW(binomPmf(obs, n, p), `Dat is P(${VX} = ${obs}). De overschrijdingskans is de kans op ${obs} of nog meer.`);
                    } else {
                        addW(tailLo(obs - 1, n, p), `Let op de grens: bij "${obs} of minder" hoort ${obs} er zelf ook bij.`);
                        addW(1 - binomCdf(obs, n, p), `Je hebt de verkeerde kant berekend. De overschrijdingskans is de kans op ${obs} of minder: P(${VX} ≤ ${obs}).`);
                        addW(binomPmf(obs, n, p), `Dat is P(${VX} = ${obs}). De overschrijdingskans is de kans op ${obs} of nog minder.`);
                    }
                    P.eventHint = (v) => { const w = wrongs.find(x => Math.abs(x.value - v) < 1e-9); return (w ? w.msg + " " : "") + `De overschrijdingskans is ${notH}.`; };
                    P.valueHint = (v, tol) => { const w = wrongs.find(x => Math.abs(x.value - v) <= Math.max(tol, 1e-9)); return w ? w.msg : ""; };
                    P.isNwReady = (ast) => {
                        if (containsNode(ast, nd => nd.op === "func")) return true;
                        if (ast.op !== "prob") return false;
                        const e = ast.event;
                        return Boolean(e.eq) || ((!e.lo || e.loIncl) && (!e.hi || e.hiIncl));
                    };
                    P.nwNeededMsg = `Goed! De NumWorks kent alleen ≤ en ≥. Schrijf die vorm erachter: … = ${notH} =`;
                    P.paramSpec = binomParamSpec(n, pObj, `Bekijk nu in het animatiescherm hoe je dit invult op de NumWorks. Schrijf daarna de overschrijdingskans op: ${notH} ≈ … (3 decimalen).`);
                    const dec = decisionForm({ pval, alpha, two, h1Text, h0Text });
                    P.forms.push(dec);
                    P.reject = dec.reject;
                    P.answerMsg = `Goed, de overschrijdingskans is ${rounded}.`;
                    P.notebook = (st ? [`${VX} is het aantal ${st.xUnit}`] : []).concat([hypLine, distLine, `${notH} ≈ ${rounded}`,
                        `${rounded} ${dec.reject ? "&lt;" : "&gt;"} ${two ? "½α = " + nl(aEff) : "α = " + nl(alpha)}, dus ${H0} ${dec.reject ? "verwerpen" : "niet verwerpen"}.`,
                        `Conclusie: er is ${dec.reject ? "" : "geen "}reden om aan te nemen dat ${h1Text}.`]);
                    const nwTxt = upper ? `P(X ≥ a) met a = ${obs}` : `P(X ≤ a) met a = ${obs}`;
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: `${st ? "Lees wat normaal is (H₀) en wat er vermoed wordt (H₁). " : ""}Waarneming: ${obsHtml} bij n = ${n}. Significantieniveau: ${spec.alphaPct ? alphaTxt : "α = " + alphaTxt}.`, rule: "Binomiale toets: X telt het aantal successen; de hypothesen gaan over de kans p." },
                        { title: "Stap 2: Hypothesen", body: `${hypLine}. Onder ${H0} is ${VX} binomiaal verdeeld met n = ${n} en p = ${pT}. Verwacht onder ${H0}: n · p = ${nl(roundTo(n * p, 2))}.`, rule: "In H₀ staat de kans p waarmee je rekent." },
                        { title: "Stap 3: Overschrijdingskans", body: `De waarneming ${obs} ligt ${upper ? "boven" : "onder"} de verwachting, dus de overschrijdingskans is de kans op ${obs} of nog ${upper ? "meer" : "minder"}: ${notH}.${two ? " Tweezijdig: vergelijk straks met ½α." : ""}`, rule: "Bij een binomiale toets hoort de waarneming zelf bij de overschrijdingskans." },
                        { title: "Stap 4: NumWorks & besluit", body: `Kansrekenen-app → Binomiale verdeling → n = ${n}, p = ${pObj.frac || pt(p)} → Volgende → ${nwTxt}. Uitkomst ${String(+pval.toPrecision(7))}, dus ${notH} ≈ <strong>${rounded}</strong>. ${rounded} ${dec.reject ? "&lt;" : "&gt;"} ${two ? "½α" : "α"} = ${nl(aEff)}, dus ${H0} ${dec.reject ? "verwerpen" : "niet verwerpen"}.`,
                          hiddenBody: `Kansrekenen-app → Binomiale verdeling → n = ${n}, p = ${pObj.frac || pt(p)} → Volgende. Kies zelf het symbool, vul de waarneming in en schrijf de overschrijdingskans op (3 decimalen).`,
                          valueBody: `De NumWorks geeft ${String(+pval.toPrecision(7))}. Rond zelf af op 3 decimalen: ${notH} ≈ …`,
                          rule: `Overschrijdingskans ≤ ${two ? "½α" : "α"} → H₀ verwerpen; groter → H₀ niet verwerpen.` }
                    ];
                    P.banners = [[], [hypLine, distLine], [`Overschrijdingskans: <strong>${notH}</strong>`, `staven ${P.lo} t/m ${P.hi}`],
                        [`NumWorks: ${notH} = ${String(+pval.toPrecision(7))}`, `<strong style="color: var(--emerald-dark);">${notH} ≈ ${rounded}</strong>`, `${rounded} ${dec.reject ? "&lt;" : "&gt;"} ${two ? "½α" : "α"} = ${nl(aEff)} → ${H0} ${dec.reject ? "verwerpen" : "niet verwerpen"}`]];
                    P.bannersHidden = [null, null, null, [`Kansrekenen-app → Binomiale verdeling: n = ${n}, p = ${pObj.frac || pt(p)} → Volgende`, `Kies nu zelf het symbool en vul de waarneming in`, `Schrijf zelf op: ${notH} ≈ … (3 decimalen)`]];
                    P.bannersValue = [null, null, null, [`NumWorks: ${notH} = ${String(+pval.toPrecision(7))}`, `Rond nu zelf af: ${notH} ≈ … (3 decimalen)`]];
                    return P;
                }

                // Kritiek gebied (eenzijdig)
                const g = binomKG(n, p, side, alpha);
                const tail = k => side === "gt" ? tailUp(k, n, p) : tailLo(k, n, p);
                const opH = side === "gt" ? "≥" : "≤";
                const prev = side === "gt" ? g - 1 : g + 1;           // net niet meer in het kritieke gebied
                const ineqHtml = `P(${VX} ${opH} <span class="math-var">g</span>) ≤ ${nl(alpha)}`;
                Object.assign(P, { g, kgSide: side, ineqHtml, target: tail(g) });
                P.rows = [];
                const lo = Math.max(0, Math.min(g, prev) - 2), hi = Math.min(n, Math.max(g, prev) + 2);
                for (let k = lo; k <= hi; k++) P.rows.push({ k, v: tail(k) });
                const kgf = kgDecisionForm({ vHtml: VX, side, g, integer: true, obs, obsHtml, h1Text, h0Text });
                P.forms.push(kgf);
                P.reject = kgf.inKG;
                P.paramSpec = binomParamSpec(n, pObj, `Bekijk nu in het animatiescherm hoe je met de NumWorks waarden van g probeert. Schrijf daarna op: g = …`);
                P.answerMsg = `Goed, g = ${g}.`;
                const pv = k => nl(roundTo(tail(k), 3), 3);
                const prevLine = `P(${VX} ${opH} ${prev}) ≈ ${pv(prev)} &gt; ${nl(alpha)} en P(${VX} ${opH} ${g}) ≈ ${pv(g)} ≤ ${nl(alpha)}, dus <span class="math-var">g</span> = ${g}`;
                P.notebook = (st ? [`${VX} is het aantal ${st.xUnit}`] : []).concat([hypLine, distLine, ineqHtml, prevLine,
                    `Kritiek gebied: ${VX} ${opH} ${g}`,
                    `${obsHtml} ligt ${kgf.inKG ? "in" : "niet in"} het kritieke gebied, dus ${H0} ${kgf.inKG ? "verwerpen" : "niet verwerpen"}.`,
                    `Conclusie: er is ${kgf.inKG ? "" : "geen "}reden om aan te nemen dat ${h1Text}.`]);
                P.explanations = [
                    { title: "Stap 1: De opgave", body: `Waarneming: ${obsHtml} bij n = ${n}. Bepaal eerst het kritieke gebied: de waarden van ${VX} waarbij je ${H0} verwerpt.`, rule: "Het kritieke gebied ligt aan de kant van H₁." },
                    { title: "Stap 2: Hypothesen", body: `${hypLine}. Onder ${H0} is ${VX} binomiaal verdeeld met n = ${n} en p = ${pT}. Het kritieke gebied ligt ${side === "gt" ? "rechts (grote waarden)" : "links (kleine waarden)"}.`, rule: "In H₀ staat de kans p waarmee je rekent." },
                    { title: "Stap 3: Ongelijkheid", body: `Zoek de ${side === "gt" ? "kleinste" : "grootste"} g met ${ineqHtml}. Bij een binomiale verdeling kom je meestal niet precies op α uit, daarom ≤.`, rule: "Het kritieke gebied mag hoogstens kans α hebben." },
                    { title: "Stap 4: NumWorks & grens", body: `Kansrekenen-app → Binomiale verdeling → n = ${n}, p = ${pObj.frac || pt(p)} → ${side === "gt" ? "P(X ≥ a)" : "P(X ≤ a)"} en probeer waarden van a. ${prevLine}. Kritiek gebied: ${VX} ${opH} ${g}.`,
                      hiddenBody: `Kansrekenen-app → Binomiale verdeling → n = ${n}, p = ${pObj.frac || pt(p)} → Volgende → kies ${side === "gt" ? "P(X ≥ a)" : "P(X ≤ a)"} en probeer zelf waarden van a. Zoek de ${side === "gt" ? "kleinste" : "grootste"} a waarbij de kans ≤ ${nl(alpha)} is. Schrijf op: g = …`,
                      rule: "Schrijf twee waarden op: één net erbuiten (> α) en de grens (≤ α)." }
                ];
                P.banners = [[], [hypLine, distLine], [`<strong>${ineqHtml}</strong>`, `zoek de ${side === "gt" ? "kleinste" : "grootste"} g`],
                    [`P(${VX} ${opH} ${prev}) ≈ ${pv(prev)} &gt; ${nl(alpha)}`, `P(${VX} ${opH} ${g}) ≈ ${pv(g)} ≤ ${nl(alpha)}`, `<strong style="color: var(--emerald-dark);">g = ${g}: kritiek gebied ${VX} ${opH} ${g}</strong>`]];
                P.bannersHidden = [null, null, null, [`Kansrekenen-app → Binomiale verdeling: n = ${n}, p = ${pObj.frac || pt(p)} → Volgende`, `Probeer zelf waarden van a bij ${side === "gt" ? "P(X ≥ a)" : "P(X ≤ a)"}`, `Schrijf op: g = …`]];
                return P;
            }

            // Controle van een stap bij het binomiale kritieke gebied
            function checkBinomKG(raw, P, q) {
                raw = String(raw || "").replace(/\\(leq?|geq?)(?=[a-z])/g, "\\$1 ");
                let s;
                try { s = normalizeFormulaLatex(raw); } catch (e) { return { status: "error", msg: e.message }; }
                s = s.replace(/(\d),(\d)/g, "$1.$2");
                const opWant = P.kgSide === "gt" ? "≥" : "≤";
                if (!q.calcShown) {
                    const m = s.match(/^P\(X([≥≤<>])g\)([≤<=])(\d*\.?\d+)$/);
                    if (!m) {
                        if (/^g=/.test(s)) return { status: "warning", msg: `Schrijf eerst de ongelijkheid op: ${P.ineqHtml}. Daarna zoek je g met de NumWorks.` };
                        return { status: "warning", msg: `Begin met de ongelijkheid voor de grens: ${P.ineqHtml}` };
                    }
                    const [, op, rel, av] = m;
                    if (op !== opWant) {
                        if ((op === ">" && opWant === "≥") || (op === "<" && opWant === "≤")) return { status: "error", msg: `Gebruik ${opWant}: de grens g hoort zelf bij het kritieke gebied. Dus ${P.ineqHtml}.` };
                        return { status: "error", msg: `Het kritieke gebied ligt aan de kant van ${H1}: ${P.kgSide === "gt" ? "grote" : "kleine"} waarden. Schrijf ${P.ineqHtml}.` };
                    }
                    if (rel === "=") return { status: "error", msg: `Bij een binomiale verdeling kom je bijna nooit precies op α uit. Schrijf ${P.ineqHtml}.` };
                    if (Math.abs(parseFloat(av) - P.alpha) > 1e-9) return { status: "error", msg: `Rechts hoort het significantieniveau α = ${nl(P.alpha)}.` };
                    return { status: "step", calc: true, note: "Klaar voor de NumWorks", msg: "" };
                }
                // Na de NumWorks: tussenstappen P(X ≥ k) ≈ … of het antwoord g = …
                const mg = s.match(/^g=(\d+)$/);
                if (mg) {
                    const v = +mg[1];
                    if (v === P.g) return { status: "solved" };
                    const t = k => nl(roundTo(P.kgSide === "gt" ? tailUp(k, P.n, P.p) : tailLo(k, P.n, P.p), 3), 3);
                    const inside = P.kgSide === "gt" ? v > P.g : v < P.g;
                    if (inside) return { status: "error", msg: `Bij g = ${v} is de kans ook ≤ ${nl(P.alpha)}, maar het kan nog ${P.kgSide === "gt" ? "kleiner" : "groter"}. Gevraagd is de ${P.kgSide === "gt" ? "kleinste" : "grootste"} g.` };
                    return { status: "error", msg: `Bij g = ${v} is P(X ${opWant} ${v}) ≈ ${t(v)}; dat is groter dan α = ${nl(P.alpha)}. Probeer een ${P.kgSide === "gt" ? "grotere" : "kleinere"} g.` };
                }
                let parts;
                try { parts = parseChain(raw); } catch (e) { return { status: "error", msg: e.message }; }
                if (parts[0].ast.op === "prob" && parts.length >= 2) {
                    let vals;
                    try { vals = parts.map(pp => evalAst(pp.ast, P.ctx)); } catch (e) { return { status: "error", msg: e.message }; }
                    for (let i = 1; i < parts.length; i++) {
                        if (Math.abs(vals[i] - vals[0]) > partTolerance(parts[i].ast, 1e-7)) return { status: "error", msg: "Deze kans klopt niet. Lees de uitkomst nog eens af op de NumWorks." };
                    }
                    const big = vals[0] > P.alpha + 1e-12;
                    return { status: "step", note: big ? "&gt; α" : "≤ α", msg: `Goed: deze kans is ${big ? "groter dan" : "kleiner dan of gelijk aan"} α = ${nl(P.alpha)}. Schrijf tot slot op: g = …` };
                }
                return { status: "warning", msg: "Schrijf het antwoord op als g = … (een geheel getal)." };
            }

            // ---------- Generator ----------
            function generateBinomToets(catChoice, mode) {
                const cats = [CAT_BH, CAT_BP, CAT_B2, CAT_BK];
                const cat = catChoice === "mixed" ? randChoice(cats) : catChoice;
                const useStory = cat === CAT_BH || mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                for (let tries = 0; tries < 150; tries++) {
                    const alpha = randChoice([0.05, 0.05, 0.01, 0.1]);
                    let st = null, side, pObj, n;
                    if (useStory) {
                        const pool = BT_STORIES.filter(s => cat === CAT_B2 ? s.sides.includes("ne") : cat === CAT_BH ? true : s.sides.some(x => x !== "ne"));
                        st = randChoice(pool);
                        side = cat === CAT_B2 ? "ne" : randChoice(cat === CAT_BH ? st.sides : st.sides.filter(x => x !== "ne"));
                        pObj = randChoice(st.p0s); n = randChoice(st.ns);
                    } else {
                        side = cat === CAT_B2 ? "ne" : randChoice(["lt", "gt"]);
                        pObj = { v: randChoice([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]) };
                        n = randChoice([20, 25, 30, 40, 50, 60]);
                    }
                    const p = pObj.v;
                    if (cat === CAT_BH) {
                        return buildHypOnly(cat, {
                            param: "p", value: p, valTxt: pObj.frac, side, alpha, alphaPct: Math.random() < 0.5,
                            text: `${st.claim(p)} ${st.susp[side]} ${st.obs(n, Math.round(n * p))}`.replace(/\s+$/, ""),
                            susp: st.susp[side], label: `${st.icon} hypothesen`, claimShort: `p = ${pTxtOf(pObj)}`, suspShort: st.h1[side](p),
                            xform: xFormBinom(st), xNotebook: `${VX} is het aantal ${st.xUnit}`
                        });
                    }
                    const sd = Math.sqrt(n * p * (1 - p));
                    const two = side === "ne";
                    const aEff = two ? alpha / 2 : alpha;
                    const dir = side === "gt" ? 1 : side === "lt" ? -1 : randChoice([-1, 1]);
                    if (cat === CAT_BK) {
                        const g = binomKG(n, p, side, alpha);
                        if (g === null || g <= 1 || g >= n - 1) continue;
                        const obs = g + randChoice([-3, -2, -1, 0, 1, 2]);
                        if (obs < 0 || obs > n) continue;
                        return buildBinomToets(cat, { method: "kg", n, pObj, side, alpha, obs, story: st, alphaPct: Boolean(st) && Math.random() < 0.5 });
                    }
                    const obs = Math.round(n * p + dir * (1 + Math.random() * 2) * sd);
                    if (obs < 0 || obs > n) continue;
                    const upper = side === "gt" || (two && obs > n * p);
                    const pval = upper ? tailUp(obs, n, p) : tailLo(obs, n, p);
                    if (!(pval > 0.002 && pval < 0.3)) continue;
                    if (Math.abs(roundTo(pval, 3) - aEff) < 0.004 || Math.abs(pval - aEff) < 0.003) continue;
                    if (Math.abs(roundTo(pval * 1000, 6) % 1 - 0.5) < 0.02) continue;
                    return buildBinomToets(cat, { method: "p", n, pObj, side, alpha, obs, story: st, alphaPct: Boolean(st) && Math.random() < 0.5 });
                }
                return buildBinomToets(cat, { method: "p", n: 30, pObj: { v: 0.4 }, side: "gt", alpha: 0.05, obs: 17, story: null });
            }

            // ---------- Animatiescherm ----------
            function btQuestionChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                return [ctx.chipBox([{ html: `${H0}: p = ${pTxtOf(P.pObj)}`, type: "num" }], { badge: "bewering", animCls: a }),
                        ctx.chipBox([{ html: `n = ${P.n}`, type: "num" }], { animCls: a }),
                        ctx.chipBox([{ html: P.obsHtml, type: "group" }], { badge: "waarneming", animCls: a })];
            }
            function nwTableScreen(P, rows, upTo) {
                const body = document.createElement("div");
                Object.assign(body.style, { padding: "6px 7px 10px", minHeight: "150px" });
                const op = P.kgSide === "gt" ? "≥" : "≤";
                let html = `<div style="text-align:center; color:#9aa0a6; font-size:10px; margin:2px 0 6px;">P(X${op}a) voor verschillende a</div><table style="width:100%; border-collapse:collapse; font-size:11.5px;">`;
                rows.forEach((r, i) => {
                    const show = i < upTo;
                    const ok = r.v <= P.alpha + 1e-12;
                    const isG = r.k === P.g;
                    html += `<tr style="background:${show && isG ? "#fde9c3" : "#fff"}; border-top:1px solid #e3e5ea;"><td style="padding:3px 5px;">P(X${op}${r.k})</td><td style="padding:3px 5px; text-align:right; font-weight:${isG ? 800 : 400}; color:${show ? (ok ? "#047857" : "#b91c1c") : "#cbd5e1"};">${show ? String(+r.v.toPrecision(6)) : "…"}</td></tr>`;
                });
                body.innerHTML = html + "</table>";
                return nwDevice("Binomiale verdeling", `n = ${P.n} p = ${pNum({ value: P.p, frac: P.pObj.frac })}`, body);
            }
            function renderBinomToets(P, k, ctx) {
                if (P.hypOnly) return renderHypOnly(P, k, ctx);
                const col = stageColumn();
                ctx.row.appendChild(col);
                if (k === 0) { col.appendChild(chipsRow(ctx, btQuestionChips(P, ctx, true))); return; }
                if (k === 1) {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    col.appendChild(chipsRow(ctx, hypChips(Object.assign({}, P, { param: "p", value: P.p }), ctx, true)));
                    col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: `onder ${H0}: n = ${P.n}, p = ${pTxtOf(P.pObj)}`, type: "one" }], { badge: "binomiaal", animCls: "anim-enter" })]));
                    const chart = buildBinomChart(P.n, P.p);
                    col.appendChild(chart.svg);
                    ctx.schedule(() => { if (chart.bars[P.obs]) chart.bars[P.obs].setAttribute("fill", "#f59e0b"); }, 600);
                    return;
                }
                if (k === 2) {
                    const chart = buildBinomChart(P.n, P.p);
                    if (P.method === "p") {
                        col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { badge: "overschrijdingskans", animCls: "anim-enter" })]));
                        col.appendChild(chart.svg);
                        const list = [];
                        for (let i = P.lo; i <= P.hi; i++) list.push(i);
                        list.forEach((i, j) => ctx.schedule(() => { chart.bars[i].setAttribute("fill", "#6366f1"); }, 400 + j * 40));
                    } else {
                        col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: P.ineqHtml, type: "var1" }], { badge: "grens van het kritieke gebied", animCls: "anim-enter" })]));
                        col.appendChild(chart.svg);
                    }
                    return;
                }
                const rows = [{ sym: "n", desc: "Aantal proeven", val: String(P.n) }, { sym: "p", desc: "Kans op succes", val: P.pObj.frac || pt(P.p) }];
                if (ctx.hideCalc) {
                    nwParamsOnly(ctx, col, "Binomiale verdeling", rows, null, P.method === "p" ? `${P.notationHtml} ≈ …` : `<span class="math-var">g</span> = …`, P.method === "p" ? "kies zelf het symbool en de grens op je NumWorks" : "probeer zelf waarden van a op je NumWorks");
                    return;
                }
                const reveal = ctx.progressive();
                const ps = nwParamScreen("Binomiale verdeling", rows);
                col.appendChild(ps.el);
                ps.select(0);
                ctx.schedule(() => ps.fill(0), 450);
                ctx.schedule(() => { ps.select(1); ps.fill(1); if (!ctx.silent) ctx.Sound.step(); }, 1000);
                ctx.schedule(() => ps.select(2), 1550);
                const decChip = () => {
                    const hasPost = (P.forms || []).some(f => f.phase === "post");
                    if (!hasPost) return;
                    const done = ctx.formsDone === null || (P.forms || []).some(f => f.phase === "post" && ctx.formsDone[f.id]);
                    if (done) {
                        const txt = P.method === "p"
                            ? `${P.rounded} ${P.reject ? "&lt;" : "&gt;"} ${P.two ? "½α" : "α"} = ${nl(P.aEff)} → ${H0} ${P.reject ? "verwerpen" : "niet verwerpen"}`
                            : `${P.obsHtml} ligt ${P.reject ? "in" : "niet in"} het kritieke gebied → ${H0} ${P.reject ? "verwerpen" : "niet verwerpen"}`;
                        col.appendChild(ctx.chipBox([{ html: txt, type: P.reject ? "var2" : "num" }], { badge: "besluit", animCls: "anim-enter" }));
                    } else {
                        col.appendChild(ctx.chipBox([{ html: P.method === "p" ? `vergelijk ${P.rounded} met ${P.two ? "½α" : "α"}` : "kritiek gebied → besluit", type: "one" }], { badge: "neem nu zelf een besluit", animCls: "anim-enter" }));
                    }
                };
                if (P.method === "p") {
                    let cs = null, chart = null;
                    const kind = P.upper ? "ge" : "le";
                    ctx.schedule(() => {
                        col.innerHTML = "";
                        chart = nwBinomChart(P.n, P.p);
                        cs = nwCalcScreen("Binomiale verdeling", `n = ${P.n} p = ${P.pObj.frac || pt(P.p)}`, kind, chart.svg, ["le", "range", "ge", "eq"]);
                        cs.setOpen(true);
                        col.appendChild(cs.el);
                    }, 2150);
                    ctx.schedule(() => { cs.setOpen(false); cs.fillInputs(P.obs); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                    ctx.schedule(() => { cs.setResult(String(+P.pval.toPrecision(7))); chart.highlight(P.lo, P.hi); if (!ctx.silent) ctx.Sound.ping(4); reveal(); }, 3700);
                    ctx.schedule(() => {
                        reveal();
                        if (ctx.hideAnswer) { col.appendChild(ctx.chipBox([{ html: `${P.notationHtml} ≈ …`, type: "one" }], { badge: "rond nu zelf af en schrijf het antwoord op", animCls: "anim-enter" })); return; }
                        if (!ctx.silent) ctx.Sound.success();
                        col.appendChild(ctx.chipBox([{ html: `${P.notationHtml} ≈ ${P.rounded}`, type: "var1" }], { badge: "overschrijdingskans", animCls: "anim-enter" }));
                        decChip();
                    }, 4500);
                } else {
                    let tbl = null;
                    P.rows.forEach((r, i) => ctx.schedule(() => {
                        const el = nwTableScreen(P, P.rows, i + 1);
                        if (tbl) tbl.replaceWith(el); else { col.innerHTML = ""; col.appendChild(el); }
                        tbl = el;
                        if (!ctx.silent) ctx.Sound.ping(Math.min(6, i + 1));
                    }, 2150 + i * 450));
                    const tEnd = 2150 + P.rows.length * 450 + 300;
                    ctx.schedule(() => { reveal(); reveal(); }, tEnd);
                    ctx.schedule(() => {
                        reveal();
                        if (ctx.hideAnswer) { col.appendChild(ctx.chipBox([{ html: `<span class="math-var">g</span> = …`, type: "one" }], { badge: "schrijf nu zelf de grens op", animCls: "anim-enter" })); return; }
                        if (!ctx.silent) ctx.Sound.success();
                        col.appendChild(ctx.chipBox([{ html: `<span class="math-var">g</span> = ${P.g} → kritiek gebied:&nbsp;${VX}&nbsp;${P.kgSide === "gt" ? "≥" : "≤"} ${P.g}`, type: "var1" }], { badge: "grens", animCls: "anim-enter" }));
                        decChip();
                    }, tEnd + 500);
                }
            }
            function renderBinomToetsPrev(P, k, ctx) {
                if (P.hypOnly) return renderNormToetsPrev(P, k, ctx);
                const boxes = k === 0 ? btQuestionChips(P, ctx, false) : k === 1 ? hypChips(Object.assign({}, P, { param: "p", value: P.p }), ctx, false)
                    : [ctx.chipBox([{ html: P.method === "p" ? P.notationHtml : P.ineqHtml, type: "var1" }], { animCls: "none" })];
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            const APP = {
                categories: [
                    { name: CAT_BH, icon: "⚖️", cls: "bg-slate-50 border-slate-200" },
                    { name: CAT_BP, icon: "📊", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: CAT_B2, icon: "↔️", cls: "bg-amber-50/50 border-amber-200" },
                    { name: CAT_BK, icon: "🚧", cls: "bg-indigo-50/50 border-indigo-200" }
                ],
                generate: generateBinomToets,
                parseCustom: () => null,
                customError: "Eigen opgaven invoeren kan in dit lab niet. Kies een voorbeeld of klik op 🎲 Willekeurige opgave.",
                renderStep: renderBinomToets,
                renderPrev: renderBinomToetsPrev,
                autoplayExtra: (P, k) => k === 1 ? 1000 : k === 2 ? 1400 : k === 3 ? (P.method === "kg" ? 3300 + (P.rows || []).length * 450 : 4900) : 300,
                checkStep: (raw, P, q) => P.method === "kg" ? checkBinomKG(raw, P, q) : h11NotationStep(raw, P, q),
                maxUnlocked: h11Unlocked,
                lockHint: (P, q, k) => {
                    if (P.hypOnly || k === 1) return "Vul eerst zelf de rij hierboven in (X en de hypothesen).";
                    if (k === 2) return P.method === "kg" ? "Schrijf eerst zelf de ongelijkheid voor g op." : "Schrijf eerst zelf de overschrijdingskans op als kansnotatie, zonder antwoord.";
                    return q.steps.length ? "Vul eerst zelf n en p in." : "Schrijf eerst de kansnotatie op en vul daarna n en p in.";
                },
                emptyMsg: "Schrijf eerst de kansnotatie op, bijvoorbeeld P(X ≥ 17) =",
                solvedSuffix: "De toets is helemaal uitgevoerd."
            };
            const B = BT_STORIES;
            APP.EXAMPLES = [
                buildHypOnly(CAT_BH, { param: "p", value: 0.5, side: "gt", alpha: 0.05, text: `${B[0].claim()} ${B[0].susp.gt} ${B[0].obs(40, 26)}`, susp: B[0].susp.gt, label: "🪙 hypothesen", claimShort: "p = 0,5", suspShort: B[0].h1.gt(), xform: xFormBinom(B[0]), xNotebook: `${VX} is het aantal keer kop` }),
                buildHypOnly(CAT_BH, { param: "p", value: 0.9, side: "lt", alpha: 0.01, alphaPct: true, text: `${B[3].claim(0.9)} ${B[3].susp.lt} ${B[3].obs(50, 41)}`, susp: B[3].susp.lt, label: "🌱 hypothesen", claimShort: "p = 0,9", suspShort: B[3].h1.lt(0.9), xform: xFormBinom(B[3]), xNotebook: `${VX} is het aantal zaadjes dat kiemt` }),
                buildHypOnly(CAT_BH, { param: "p", value: 0.3, side: "ne", alpha: 0.05, text: `${B[5].claim(0.3)} ${B[5].susp.ne} ${B[5].obs(60, 24)}`, susp: B[5].susp.ne, label: "🗳️ hypothesen", claimShort: "p = 0,3", suspShort: B[5].h1.ne(0.3), xform: xFormBinom(B[5]), xNotebook: `${VX} is het aantal leerlingen dat lid is` }),

                buildBinomToets(CAT_BP, { method: "p", n: 30, pObj: { v: 0.4 }, side: "gt", alpha: 0.05, obs: 17, story: null }),
                buildBinomToets(CAT_BP, { method: "p", n: 40, pObj: { v: 0.5 }, side: "gt", alpha: 0.05, obs: 26, story: B[0] }),
                buildBinomToets(CAT_BP, { method: "p", n: 50, pObj: { v: 0.9 }, side: "lt", alpha: 0.05, obs: 41, story: B[3], alphaPct: true }),

                buildBinomToets(CAT_B2, { method: "p", n: 50, pObj: { v: 0.3 }, side: "ne", alpha: 0.05, obs: 22, story: null }),
                buildBinomToets(CAT_B2, { method: "p", n: 60, pObj: { v: 1 / 6, frac: "1/6" }, side: "ne", alpha: 0.05, obs: 17, story: B[1] }),
                buildBinomToets(CAT_B2, { method: "p", n: 60, pObj: { v: 0.3 }, side: "ne", alpha: 0.1, obs: 12, story: B[5] }),

                buildBinomToets(CAT_BK, { method: "kg", n: 30, pObj: { v: 0.4 }, side: "gt", alpha: 0.05, obs: 17, story: null }),
                buildBinomToets(CAT_BK, { method: "kg", n: 25, pObj: { v: 0.6 }, side: "gt", alpha: 0.05, obs: 20, story: B[2] }),
                buildBinomToets(CAT_BK, { method: "kg", n: 80, pObj: { v: 0.1 }, side: "lt", alpha: 0.05, obs: 3, story: B[4] })
            ];
