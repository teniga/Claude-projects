            /* =================================================================
               6. OPGAVEN 9.3 — DE NORMALE VERDELING
               ================================================================= */
            const NORM_STORIES = [
                { icon: "🍬", mus: [1002, 1004, 1005, 1008], sigmas: [3, 4, 5], step: 1, unit: "gram",
                  intro: (m, s) => `Het gewicht van pakken suiker is normaal verdeeld met μ = ${nl(m)} gram en σ = ${nl(s)} gram.`,
                  subj: "een willekeurig pak suiker",
                  lt: a => `minder dan ${nl(a)} gram weegt`, gt: a => `meer dan ${nl(a)} gram weegt`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} gram weegt`,
                  short: { lt: a => `lichter dan ${nl(a)} g`, gt: a => `zwaarder dan ${nl(a)} g`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} g` } },
                { icon: "📏", mus: [178, 180, 182, 184], sigmas: [6, 7, 8], step: 1, unit: "cm",
                  intro: (m, s) => `De lengte van volwassen mannen is normaal verdeeld met μ = ${nl(m)} cm en σ = ${nl(s)} cm.`,
                  subj: "een willekeurige volwassen man",
                  lt: a => `kleiner is dan ${nl(a)} cm`, gt: a => `langer is dan ${nl(a)} cm`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} cm lang is`,
                  short: { lt: a => `kleiner dan ${nl(a)} cm`, gt: a => `langer dan ${nl(a)} cm`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} cm` } },
                { icon: "💡", mus: [1000, 1200, 1500], sigmas: [100, 150, 200], step: 50, unit: "uur",
                  intro: (m, s) => `De levensduur van een lamp is normaal verdeeld met μ = ${nl(m)} uur en σ = ${nl(s)} uur.`,
                  subj: "een willekeurige lamp",
                  lt: a => `minder dan ${nl(a)} uur meegaat`, gt: a => `meer dan ${nl(a)} uur meegaat`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} uur meegaat`,
                  short: { lt: a => `korter dan ${nl(a)} uur`, gt: a => `langer dan ${nl(a)} uur`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} uur` } },
                { icon: "⏱️", mus: [0.65], sigmas: [0.08], step: 0.05, unit: "s",
                  intro: (m, s) => `De reactietijd bij een test is normaal verdeeld met μ = ${nl(m)} seconde en σ = ${nl(s)} seconde.`,
                  subj: "de reactietijd van een willekeurige deelnemer",
                  lt: a => `korter is dan ${nl(a)} seconde`, gt: a => `langer is dan ${nl(a)} seconde`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} seconde ligt`,
                  short: { lt: a => `korter dan ${nl(a)} s`, gt: a => `langer dan ${nl(a)} s`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} s` } },
                { icon: "🧠", mus: [100], sigmas: [15], step: 5, unit: "",
                  intro: () => `IQ-scores zijn normaal verdeeld met μ = 100 en σ = 15.`,
                  subj: "een willekeurig persoon",
                  lt: a => `een IQ lager dan ${nl(a)} heeft`, gt: a => `een IQ hoger dan ${nl(a)} heeft`, range: (a, b) => `een IQ tussen ${nl(a)} en ${nl(b)} heeft`,
                  short: { lt: a => `IQ lager dan ${nl(a)}`, gt: a => `IQ hoger dan ${nl(a)}`, range: (a, b) => `IQ tussen ${nl(a)} en ${nl(b)}` } },
                { icon: "🥤", mus: [1500, 1505, 1510], sigmas: [8, 10, 12], step: 5, unit: "ml",
                  intro: (m, s) => `De inhoud van flessen frisdrank is normaal verdeeld met μ = ${nl(m)} ml en σ = ${nl(s)} ml.`,
                  subj: "een willekeurige fles",
                  lt: a => `minder dan ${nl(a)} ml bevat`, gt: a => `meer dan ${nl(a)} ml bevat`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} ml bevat`,
                  short: { lt: a => `minder dan ${nl(a)} ml`, gt: a => `meer dan ${nl(a)} ml`, range: (a, b) => `tussen ${nl(a)} en ${nl(b)} ml` } }
            ];

            function normNotation(ev) {
                const X = `<span class="math-var">X</span>`;
                if (ev.type === "lt") return { html: `P(${X} &lt; ${nl(ev.a)})`, latex: `P(X<${nlLatex(ev.a)})` };
                if (ev.type === "gt") return { html: `P(${X} &gt; ${nl(ev.a)})`, latex: `P(X>${nlLatex(ev.a)})` };
                return { html: `P(${nl(ev.a)} &lt; ${X} &lt; ${nl(ev.b)})`, latex: `P(${nlLatex(ev.a)}<X<${nlLatex(ev.b)})` };
            }
            function normNumWorksHtml(ev) {
                const X = `<span class="math-var">X</span>`;
                if (ev.type === "lt") return `P(${X} ≤ ${nl(ev.a)})`;
                if (ev.type === "gt") return `P(${X} ≥ ${nl(ev.a)})`;
                return `P(${nl(ev.a)} ≤ ${X} ≤ ${nl(ev.b)})`;
            }
            function normFormula(ev, mu, sigma) {
                if (ev.type === "lt") return `normcdf(${pt(ev.a)}, ${pt(mu)}, ${pt(sigma)})`;
                if (ev.type === "gt") return `1 − normcdf(${pt(ev.a)}, ${pt(mu)}, ${pt(sigma)})`;
                return `normcdfrange(${pt(ev.a)}, ${pt(ev.b)}, ${pt(mu)}, ${pt(sigma)})`;
            }
            function normTarget(ev, mu, sigma) {
                if (ev.type === "lt") return normCdf(ev.a, mu, sigma);
                if (ev.type === "gt") return 1 - normCdf(ev.a, mu, sigma);
                return normCdf(ev.b, mu, sigma) - normCdf(ev.a, mu, sigma);
            }
            function normWordsBare(ev) {
                const X = `<span class="math-var">X</span>`;
                if (ev.type === "lt") return `${X} kleiner is dan ${nl(ev.a)}`;
                if (ev.type === "gt") return `${X} groter is dan ${nl(ev.a)}`;
                return `${X} tussen ${nl(ev.a)} en ${nl(ev.b)} ligt`;
            }

            function buildNormProblem(category, mu, sigma, ev, story) {
                const target = normTarget(ev, mu, sigma);
                const not = normNotation(ev);
                const nwHtml = normNumWorksHtml(ev);
                const useWords = Boolean(story) || category === "In woorden";
                const X = `<span class="math-var">X</span>`;
                const rounded = nl(roundTo(target, 3), 3);
                const phrase = story ? (ev.type === "range" ? story.range(ev.a, ev.b) : story[ev.type](ev.a)) : normWordsBare(ev);
                const shortPhrase = story ? (ev.type === "range" ? story.short.range(ev.a, ev.b) : story.short[ev.type](ev.a)) : phrase;

                const label = story ? `kans: ${shortPhrase}` : (useWords ? `μ = ${nl(mu)}, σ = ${nl(sigma)}: kans dat ${phrase}` : `μ = ${nl(mu)}, σ = ${nl(sigma)}: ${not.html}`);
                const plain = t => t.replace(/<[^>]+>/g, "");
                const equationLatex = story
                    ? `\\text{Kans: ${plain(shortPhrase)}}`
                    : (useWords ? `\\mu=${nlLatex(mu)},\\ \\sigma=${nlLatex(sigma)}:\\quad\\text{kans dat ${plain(phrase)}}` : `\\mu=${nlLatex(mu)},\\ \\sigma=${nlLatex(sigma)}:\\quad ${not.latex}`);
                const storyHtml = story
                    ? `${story.intro(mu, sigma)} <strong>Bereken de kans dat ${story.subj} ${phrase}.</strong> <span style="color:var(--text-soft)">(Rond af op 3 decimalen.)</span>`
                    : "";

                const cands = [];
                const add = (v, msg) => { if (Number.isFinite(v) && Math.abs(v - target) > 1e-6) cands.push({ value: v, msg }); };
                add(1 - target, "Je hebt de verkeerde kant van de grens genomen. Kijk in de schets welk gebied bij de vraag hoort.");
                if (ev.type !== "range") {
                    const swapped = normCdf(ev.a, sigma, mu);
                    add(ev.type === "lt" ? swapped : 1 - swapped, "Let op de volgorde in normcdf(a, μ, σ): eerst de grens, dan μ en dan σ.");
                } else {
                    add(normCdf(ev.b, mu, sigma), `Bij een kans tussen twee grenzen gebruik je normcdfrange(${pt(ev.a)}, ${pt(ev.b)}, ${pt(mu)}, ${pt(sigma)}). Jij hebt alleen de kans links van ${nl(ev.b)} berekend.`);
                    add(1 - normCdf(ev.a, mu, sigma), `Bij een kans tussen twee grenzen gebruik je normcdfrange(${pt(ev.a)}, ${pt(ev.b)}, ${pt(mu)}, ${pt(sigma)}). Jij hebt alleen de kans rechts van ${nl(ev.a)} berekend.`);
                    add(normCdf(ev.b, sigma, mu) - normCdf(ev.a, sigma, mu), "Let op de volgorde in normcdfrange(a, b, μ, σ): eerst de grenzen, dan μ en dan σ.");
                }

                const sideTxt = ev.type === "lt" ? `links van ${nl(ev.a)}` : ev.type === "gt" ? `rechts van ${nl(ev.a)}` : `tussen ${nl(ev.a)} en ${nl(ev.b)}`;
                const P = {
                    category, mu, sigma, ev, target, story: story || null,
                    decimals: 3,
                    ctx: { dist: { type: "norm" }, vars: { "μ": mu, "σ": sigma } },
                    label, equationLatex, storyHtml,
                    btnHtml: story ? `${story.icon} ${shortPhrase}` : (useWords ? `μ=${nl(mu)}, σ=${nl(sigma)}: ${phrase}` : `μ=${nl(mu)}, σ=${nl(sigma)}: ${not.html}`),
                    notationHtml: not.html, nwHtml, phrase, shortPhrase, rounded, sideTxt,
                    eventHint: (v) => {
                        const c = cands.find(cc => Math.abs(cc.value - v) < 1e-6);
                        const pre = c && c.msg.startsWith("Je hebt de verkeerde kant") ? c.msg + " " : "";
                        return pre + (useWords ? `Het gebied ligt ${sideTxt}, dus schrijf ${not.html}.` : `Neem de kansnotatie uit de opgave over: ${not.html}.`);
                    },
                    valueHint: (v, tol) => { const c = cands.find(cc => Math.abs(cc.value - v) <= Math.max(tol, 1e-9)); return c ? c.msg : ""; }
                };

                P.explanations = [
                    {
                        title: "Stap 1: De opgave",
                        body: story ? `${story.intro(mu, sigma)} Gevraagd: de kans dat ${story.subj} ${phrase}.`
                            : `${X} is normaal verdeeld met μ = ${nl(mu)} en σ = ${nl(sigma)}. Gevraagd: ${useWords ? "de kans dat " + phrase : not.html}.`,
                        rule: "Bij een normale verdeling is een kans de oppervlakte onder de klokvormige kromme."
                    },
                    {
                        title: "Stap 2: Schets",
                        body: `Teken de kromme met μ = ${nl(mu)} in het midden; met σ = ${nl(sigma)} zet je ook μ ± σ en μ ± 2σ op de as. Zet de grens${ev.type === "range" ? "en " + nl(ev.a) + " en " + nl(ev.b) : " " + nl(ev.a)} erbij.`,
                        rule: "Een schets laat zien of het gebied links, rechts of tussen de grenzen ligt."
                    },
                    {
                        title: "Stap 3: Kansnotatie",
                        body: (useWords ? `"${phrase}" betekent het gebied ${sideTxt}: ${not.html}. ` : `${not.html} is het gebied ${sideTxt}. `) +
                            `Bij een normale verdeling maakt &lt; of ≤ niet uit: ${not.html} = ${nwHtml}.`,
                        rule: "kleiner/minder dan → links van de grens, groter/meer dan → rechts, tussen → tussen de grenzen."
                    },
                    {
                        title: "Stap 4: NumWorks & antwoord",
                        body: `Kansrekenen-app → Normale verdeling → μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende → kies het symbool voor ${ev.type === "lt" ? "P(X ≤ a)" : ev.type === "gt" ? "P(X ≥ a)" : "P(a ≤ X ≤ b)"} en vul ${ev.type === "range" ? nl(ev.a) + " en " + nl(ev.b) : nl(ev.a)} in. De NumWorks geeft ${String(+target.toPrecision(7))}, dus ${not.html} ≈ <strong>${rounded}</strong>. Of in de Rekenen-app: ${normFormula(ev, mu, sigma)}.`,
                        hiddenBody: `Kansrekenen-app → Normale verdeling → μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende. Kies daarna zelf het juiste symbool, vul de grens of grenzen in, lees de uitkomst af en rond af op 3 decimalen.`,
                        rule: "Schrijf altijd de kansnotatie op en rond af op 3 decimalen."
                    }
                ];
                P.banners = [
                    [],
                    [`μ = ${nl(mu)} (midden) &nbsp;•&nbsp; σ = ${nl(sigma)}`, `μ ± σ = ${nl(mu - sigma)} en ${nl(mu + sigma)}`, `Grens: ${ev.type === "range" ? nl(ev.a) + " en " + nl(ev.b) : nl(ev.a)}`],
                    (useWords ? [`"${phrase}" → gebied ${sideTxt}`] : [`Gebied ${sideTxt}`]).concat([`<strong>${not.html}</strong> = ${nwHtml}`]),
                    [`NumWorks (Kansrekenen): ${nwHtml} = ${String(+target.toPrecision(7))}`,
                     `<span style="color:var(--text-soft)">of Rekenen-app: ${normFormula(ev, mu, sigma)}</span>`,
                     `<strong style="color: var(--emerald-dark);">${not.html} ≈ ${rounded}</strong>`]
                ];
                P.bannersHidden = [null, null, null, [`Kansrekenen-app → Normale verdeling: μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende`, `Kies nu zelf het juiste symbool en vul de grens of grenzen in`, `Lees de uitkomst af en schrijf zelf op: ${not.html} ≈ … (3 decimalen)`]];
                P.notebook = [`${X} is <strong>normaal</strong> verdeeld met μ = ${nl(mu)} en σ = ${nl(sigma)}`,
                              `${not.html} = ${nwHtml} ≈ ${rounded}`];
                // Op de NumWorks gebruik je ≤ of ≥: die vorm moet erbij staan
                P.isNwReady = (ast) => {
                    if (containsNode(ast, nd => nd.op === "func")) return true;
                    if (ast.op !== "prob") return false;
                    const e = ast.event;
                    return !e.eq && (!e.lo || e.loIncl) && (!e.hi || e.hiIncl);
                };
                P.nwNeededMsg = `Goed! Op de NumWorks gebruik je ≤ of ≥. Bij een normale verdeling is ${not.html} = ${nwHtml}. Schrijf die vorm er nu achter: ${not.html} = ${nwHtml} =`;
                P.explanations[3].valueBody = `De NumWorks geeft ${String(+target.toPrecision(7))}. Rond dit zelf af op 3 decimalen en schrijf op: ${not.html} ≈ …`;
                P.bannersValue = [null, null, null, P.banners[3].slice(0, 2).concat([`Rond nu zelf af en schrijf op: ${not.html} ≈ … (3 decimalen)`])];
                P.paramSpec = normalParamSpec(mu, sigma, null, `Bekijk nu in het animatiescherm hoe je dit invult op de NumWorks. Schrijf daarna het antwoord op: ${not.html} ≈ … (afgerond op 3 decimalen).`);
                return P;
            }

            function snap(v, step) { return roundTo(Math.round(v / step) * step, 6); }

            function generateNorm(categoryChoice, mode) {
                const cats = ["Links van een grens", "Rechts van een grens", "Tussen twee grenzen", "In woorden", "Gemengd+"];
                const cat = categoryChoice === "mixed" ? randChoice(cats) : categoryChoice;
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                for (let tries = 0; tries < 80; tries++) {
                    let mu, sigma, step, story = null;
                    if (useStory) {
                        story = randChoice(NORM_STORIES);
                        mu = randChoice(story.mus); sigma = randChoice(story.sigmas); step = story.step;
                    } else if (cat === "Gemengd+") {
                        mu = roundTo(randInt(50, 400) / 10, 1); sigma = roundTo(randInt(8, 40) / 10, 1); step = 0.1;
                    } else {
                        mu = randInt(4, 40) * 5; sigma = randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15]); step = 1;
                    }
                    const type = cat === "Links van een grens" ? "lt" : cat === "Rechts van een grens" ? "gt"
                        : cat === "Tussen twee grenzen" ? "range" : randChoice(["lt", "gt", "range"]);
                    const far = cat === "Gemengd+" ? [0.3, 0.6, 1.2, 1.7, 2.2, 2.6] : [0.5, 0.75, 1, 1.25, 1.5, 2];
                    let ev;
                    if (type === "range") {
                        const c1 = randChoice(far), c2 = randChoice(far);
                        const same = Math.random() < 0.25;
                        let a = mu - c1 * sigma, b = mu + c2 * sigma;
                        if (same) { a = mu + Math.min(c1, c2) * sigma * 0.5; b = mu + Math.max(c1, c2) * sigma + sigma * 0.5; }
                        ev = { type, a: snap(a, step), b: snap(b, step) };
                        if (!(ev.b > ev.a)) continue;
                    } else {
                        const sign = type === "lt" ? (Math.random() < 0.75 ? -1 : 1) : (Math.random() < 0.75 ? 1 : -1);
                        ev = { type, a: snap(mu + sign * randChoice(far) * sigma, step) };
                    }
                    const P = buildNormProblem(cat, mu, sigma, ev, story);
                    if (P.target > 0.005 && P.target < 0.995 && Math.abs(roundTo(P.target * 1000, 6) % 1 - 0.5) > 0.01) return P;
                }
                return buildNormProblem(cat, 50, 4, { type: "lt", a: 45 }, null);
            }

            function parseCustomNorm(latex) {
                let s;
                try { s = normalizeFormulaLatex(latex); } catch (e) { return null; }
                const num = re => { const m = s.match(re); return m ? parseFloat(m[1].replace(",", ".")) : null; };
                const mu = num(/μ=(-?\d+(?:[.,]\d+)?)/), sigma = num(/σ=(\d+(?:[.,]\d+)?)/);
                const pi = s.indexOf("P(");
                if (mu === null || !(sigma > 0) || pi < 0) return null;
                let depth = 0, end = -1;
                for (let i = pi + 1; i < s.length; i++) {
                    if (s[i] === "(") depth++;
                    else if (s[i] === ")") { depth--; if (depth === 0) { end = i; break; } }
                }
                if (end < 0) return null;
                try {
                    const node = parseChain(s.slice(pi, end + 1))[0].ast;
                    if (node.op !== "prob") return null;
                    const e = node.event, val = x => (x ? evalAst(x, { vars: {} }) : null);
                    const lo = val(e.lo), hi = val(e.hi);
                    if (e.eq) return null;
                    let ev;
                    if (lo !== null && hi !== null) { if (!(hi > lo)) return null; ev = { type: "range", a: lo, b: hi }; }
                    else if (hi !== null) ev = { type: "lt", a: hi };
                    else if (lo !== null) ev = { type: "gt", a: lo };
                    else return null;
                    return buildNormProblem("Eigen invoer", mu, sigma, ev, null);
                } catch (e) { return null; }
            }

            // ---------- Animatiescherm ----------
            function normChart(P, opts) {
                const { mu, sigma } = P;
                const labels = [-2, -1, 0, 1, 2].map(c => ({ v: mu + c * sigma, txt: nl(roundTo(mu + c * sigma, 4)), bold: c === 0 }));
                return buildNormalChart(mu, sigma, Object.assign({ labels }, opts || {}));
            }
            function normShade(P, chart, animateMs) {
                const ev = P.ev, big = 1e9;
                if (ev.type === "lt") chart.shade(-big, ev.a, null, animateMs, false);
                else if (ev.type === "gt") chart.shade(ev.a, big, null, animateMs, true);
                else chart.shade(ev.a, ev.b, null, animateMs, false);
            }
            function normMarkers(P, chart) {
                chart.marker(P.ev.a, nl(P.ev.a));
                if (P.ev.type === "range") chart.marker(P.ev.b, nl(P.ev.b));
            }
            function normQuestionChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                if (P.story) return [ctx.chipBox([{ html: `kans: ${P.shortPhrase}`, type: "group" }], { badge: "gevraagd", animCls: a })];
                const base = [ctx.chipBox([{ html: `μ = ${nl(P.mu)}`, type: "num" }], { animCls: a }), ctx.chipBox([{ html: `σ = ${nl(P.sigma)}`, type: "num" }], { animCls: a })];
                const q = P.category === "In woorden" ? `kans dat ${P.phrase}` : `${P.notationHtml} = ?`;
                return base.concat([ctx.chipBox([{ html: q, type: "group" }], { badge: "gevraagd", animCls: a })]);
            }
            function normParamChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                return [
                    ctx.chipBox([{ html: `μ = ${nl(P.mu)}`, type: "num" }], { animCls: a }),
                    ctx.chipBox([{ html: `σ = ${nl(P.sigma)}`, type: "num" }], { animCls: a }),
                    ctx.chipBox([{ html: P.ev.type === "range" ? `grenzen ${nl(P.ev.a)} en ${nl(P.ev.b)}` : `grens ${nl(P.ev.a)}`, type: "var2" }], { animCls: a })
                ];
            }

            function renderNormPrev(P, k, ctx) {
                const boxes = k === 0 ? normQuestionChips(P, ctx, false)
                    : k === 1 ? normParamChips(P, ctx, false)
                    : [ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { animCls: "none" })];
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            function renderNormStep(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                if (k === 0) { col.appendChild(chipsRow(ctx, normQuestionChips(P, ctx, true))); return; }
                if (k === 1) {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    col.appendChild(chipsRow(ctx, normParamChips(P, ctx, true)));
                    const chart = normChart(P);
                    chart.svg.classList.add("anim-enter");
                    col.appendChild(chart.svg);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(3); normMarkers(P, chart); }, 700);
                    return;
                }
                if (k === 2) {
                    const items = [];
                    if (P.story || P.category === "In woorden") items.push(ctx.chipBox([{ html: P.story ? P.shortPhrase : P.phrase, type: "group" }], { badge: "woorden", animCls: "anim-enter" }), ctx.dot("→"));
                    items.push(ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { badge: "kansnotatie", animCls: "anim-enter" }));
                    const row = chipsRow(ctx, items);
                    col.appendChild(row);
                    const chart = normChart(P);
                    col.appendChild(chart.svg);
                    normMarkers(P, chart);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); normShade(P, chart, 900 * (ctx.speed || 1)); }, 450);
                    ctx.schedule(() => {
                        const ev = P.ev;
                        const lo = ev.type === "gt" ? ev.a : ev.type === "range" ? ev.a : chart.xmin;
                        const hi = ev.type === "lt" ? ev.a : ev.type === "range" ? ev.b : chart.xmax;
                        chart.areaLabel(lo, hi, "?");
                        row.appendChild(ctx.dot("="));
                        row.appendChild(ctx.chipBox([{ html: P.nwHtml, type: "var2" }], { badge: "NumWorks-vorm", animCls: "anim-flip" }));
                    }, 1500);
                    return;
                }
                // k === 3: NumWorks (Kansrekenen-app), daarna pas het antwoord
                if (ctx.hideCalc) {
                    nwParamsOnly(ctx, col, "Normale verdeling", [
                        { sym: "μ", desc: "Gemiddelde", val: pt(P.mu) },
                        { sym: "σ", desc: "Standaardafwijking", val: pt(P.sigma) }
                    ], "Laat een veld leeg om de bijbehorende waarde te berekenen.", `${P.notationHtml} ≈ …`, "kies zelf het symbool en de grens op je NumWorks");
                    return;
                }
                const reveal = ctx.progressive();
                const ev = P.ev;
                const kind = ev.type === "lt" ? "le" : ev.type === "gt" ? "ge" : "range";
                const ps = nwParamScreen("Normale verdeling", [
                    { sym: "μ", desc: "Gemiddelde", val: pt(P.mu) },
                    { sym: "σ", desc: "Standaardafwijking", val: pt(P.sigma) }
                ], "Laat een veld leeg om de bijbehorende waarde te berekenen.");
                col.appendChild(ps.el);
                ps.select(0);
                ctx.schedule(() => ps.fill(0), 450);
                ctx.schedule(() => { ps.select(1); ps.fill(1); if (!ctx.silent) ctx.Sound.step(); }, 1000);
                ctx.schedule(() => { ps.select(2); }, 1550);
                let cs = null, chart = null;
                ctx.schedule(() => {
                    if (!ctx.silent) ctx.Sound.step();
                    col.innerHTML = "";
                    chart = nwNormChart(P.mu, P.sigma);
                    cs = nwCalcScreen("Normale verdeling", `μ = ${pt(P.mu)} σ = ${pt(P.sigma)}`, kind, chart.svg, ["le", "range", "ge"]);
                    cs.setOpen(true);
                    col.appendChild(cs.el);
                }, 2150);
                ctx.schedule(() => { cs.setOpen(false); cs.fillInputs(pt(ev.a), ev.type === "range" ? pt(ev.b) : undefined); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                ctx.schedule(() => {
                    cs.setResult(ctx.hideCalc ? "?" : String(+P.target.toPrecision(7)));
                    if (ev.type === "lt") chart.fill(-1e9, ev.a); else if (ev.type === "gt") chart.fill(ev.a, 1e9); else chart.fill(ev.a, ev.b);
                    if (!ctx.silent) ctx.Sound.ping(4);
                    reveal(); reveal();
                }, 3700);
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
                    { name: "Links van een grens", icon: "⬅️", cls: "bg-slate-50 border-slate-200" },
                    { name: "Rechts van een grens", icon: "➡️", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Tussen twee grenzen", icon: "↔️", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "In woorden", icon: "💬", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "Gemengd+", icon: "✨", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generateNorm,
                parseCustom: parseCustomNorm,
                customError: "Voer μ, σ en een kans in, bijvoorbeeld μ = 50, σ = 4, P(X < 45) of μ = 182, σ = 7, P(175 < X < 190).",
                renderStep: renderNormStep,
                renderPrev: renderNormPrev,
                autoplayExtra: (P, k) => k === 1 ? 900 : k === 2 ? 1700 : k === 3 ? 4300 : 300,
                checkStep: (raw, P, q) => checkNotationStep(raw, P, q),
                maxUnlocked: (P, q) => q.calcShown ? 3 : q.steps.length > 0 ? 2 : 1,
                lockHint: (P, q, k) => k === 2 ? "Schrijf eerst zelf de kansnotatie op, zonder antwoord."
                    : (q.steps.length ? "Vul eerst zelf μ en σ in." : "Schrijf eerst de kansnotatie op en vul daarna μ en σ in."),
                emptyMsg: "Schrijf eerst de kansnotatie op zonder antwoord, bijvoorbeeld P(X < 45) =",
                solvedSuffix: "Dit is de juiste kans, afgerond op 3 decimalen."
            };
            APP.EXAMPLES = [
                buildNormProblem("Links van een grens", 50, 4, { type: "lt", a: 45 }, null),
                buildNormProblem("Links van een grens", 120, 15, { type: "lt", a: 135 }, null),
                buildNormProblem("Links van een grens", 1005, 4, { type: "lt", a: 1000 }, NORM_STORIES[0]),

                buildNormProblem("Rechts van een grens", 50, 4, { type: "gt", a: 56 }, null),
                buildNormProblem("Rechts van een grens", 80, 6, { type: "gt", a: 74 }, null),
                buildNormProblem("Rechts van een grens", 182, 7, { type: "gt", a: 195 }, NORM_STORIES[1]),

                buildNormProblem("Tussen twee grenzen", 50, 4, { type: "range", a: 45, b: 55 }, null),
                buildNormProblem("Tussen twee grenzen", 100, 15, { type: "range", a: 110, b: 130 }, null),
                buildNormProblem("Tussen twee grenzen", 1200, 150, { type: "range", a: 1000, b: 1400 }, NORM_STORIES[2]),

                buildNormProblem("In woorden", 30, 5, { type: "lt", a: 22 }, null),
                buildNormProblem("In woorden", 64, 3, { type: "range", a: 60, b: 70 }, null),
                buildNormProblem("In woorden", 0.65, 0.08, { type: "gt", a: 0.8 }, NORM_STORIES[3]),

                buildNormProblem("Gemengd+", 12.5, 1.8, { type: "gt", a: 16.2 }, null),
                buildNormProblem("Gemengd+", 24.3, 2.6, { type: "range", a: 18.5, b: 22 }, null),
                buildNormProblem("Gemengd+", 1505, 10, { type: "lt", a: 1480 }, NORM_STORIES[5])
            ];
