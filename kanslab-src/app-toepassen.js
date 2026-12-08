            /* =================================================================
               6. OPGAVEN 9.4 — DE NORMALE VERDELING TOEPASSEN
                  onbekende grens g, onbekende μ of onbekende σ
               ================================================================= */
            const pct = p => `${nl(roundTo(p * 100, 4))}%`;

            const APPL_STORIES = [
                { icon: "🍬", kind: "grens", side: "lt", D: 1, mus: [1002, 1005, 1008], sigmas: [3, 4, 5], ps: [0.02, 0.05, 0.1],
                  text: (P) => `Het gewicht van pakken suiker is normaal verdeeld met μ = ${nl(P.mu)} gram en σ = ${nl(P.sigma)} gram. De ${pct(P.p)} lichtste pakken worden afgekeurd. Bereken het gewicht g waaronder een pak wordt afgekeurd.`,
                  short: (P) => `lichtste ${pct(P.p)}: g = ?` },
                { icon: "📏", kind: "grens", side: "gt", D: 1, mus: [180, 182, 184], sigmas: [6, 7, 8], ps: [0.05, 0.1, 0.15, 0.2],
                  text: (P) => `De lengte van volwassen mannen is normaal verdeeld met μ = ${nl(P.mu)} cm en σ = ${nl(P.sigma)} cm. De ${pct(P.p)} langste mannen zijn langer dan g cm. Bereken g.`,
                  short: (P) => `langste ${pct(P.p)}: g = ?` },
                { icon: "🧠", kind: "grens", side: "gt", D: 1, mus: [100], sigmas: [15], ps: [0.01, 0.02, 0.05],
                  text: (P) => `IQ-scores zijn normaal verdeeld met μ = 100 en σ = 15. Slechts ${pct(P.p)} van de mensen heeft een IQ hoger dan g. Bereken g.`,
                  short: (P) => `hoogste ${pct(P.p)} IQ: g = ?` },
                { icon: "🥔", kind: "mu", side: "lt", D: 1, sigmas: [2, 3, 4], as: [150, 175, 200], ps: [0.01, 0.02, 0.05],
                  text: (P) => `Een machine vult zakken chips. Het gewicht is normaal verdeeld met σ = ${nl(P.sigma)} gram. Op de zak staat ${nl(P.a)} gram. Slechts ${pct(P.p)} van de zakken mag minder dan ${nl(P.a)} gram bevatten. Bereken op welk gemiddelde μ de machine moet worden ingesteld.`,
                  short: (P) => `chips: μ = ?` },
                { icon: "💡", kind: "mu", side: "gt", D: 1, sigmas: [100, 120, 150], as: [800, 1000], ps: [0.9, 0.95],
                  text: (P) => `De levensduur van lampen is normaal verdeeld met σ = ${nl(P.sigma)} uur. De fabrikant wil dat ${pct(P.p)} van de lampen langer dan ${nl(P.a)} uur meegaat. Bereken μ.`,
                  short: (P) => `lampen: μ = ?` },
                { icon: "🥤", kind: "sigma", side: "lt", D: 1, mus: [1505, 1510, 1515], deltas: [-5, -10, -15], ps: [0.02, 0.04, 0.05, 0.1],
                  text: (P) => `De inhoud van flessen frisdrank is normaal verdeeld met μ = ${nl(P.mu)} ml. Van de flessen bevat ${pct(P.p)} minder dan ${nl(P.a)} ml. Bereken σ.`,
                  short: (P) => `flessen: σ = ?` },
                { icon: "🚌", kind: "sigma", side: "gt", D: 1, mus: [25, 30, 40], deltas: [5, 8, 10], ps: [0.05, 0.1, 0.15],
                  text: (P) => `De reistijd van een busrit is normaal verdeeld met μ = ${nl(P.mu)} minuten. Bij ${pct(P.p)} van de ritten duurt de reis langer dan ${nl(P.a)} minuten. Bereken σ.`,
                  short: (P) => `busrit: σ = ?` }
            ];

            // spec: { kind, side, p, mu?, sigma?, a?, D, story? }
            function buildApplProblem(category, spec) {
                const { kind, side, p } = spec;
                const D = spec.D || 1;
                const leftP = side === "lt" ? p : 1 - p;          // kans links van de grens
                const zL = invNormStd(leftP);
                let mu = spec.mu, sigma = spec.sigma, bound, U;
                if (kind === "grens") { bound = invNorm(leftP, mu, sigma); U = "g"; }
                else if (kind === "mu") { bound = spec.a; mu = spec.a - sigma * zL; U = "μ"; }
                else { bound = spec.a; sigma = (spec.a - mu) / zL; U = "σ"; }
                if (!(sigma > 0)) return null;
                const trueU = kind === "grens" ? bound : kind === "mu" ? mu : sigma;
                const X = `<span class="math-var">X</span>`;
                const opH = side === "lt" ? "&lt;" : "&gt;", opL = side === "lt" ? "<" : ">";
                const bH = kind === "grens" ? `<span class="math-var">g</span>` : nl(bound);
                const bL = kind === "grens" ? "g" : nlLatex(bound);
                const eqHtml = `P(${X} ${opH} ${bH}) = ${nl(p)}`;
                const eqLatex = `P(X${opL}${bL})=${nlLatex(p)}`;
                const givenHtml = kind === "grens" ? `μ = ${nl(mu)}, σ = ${nl(sigma)}` : kind === "mu" ? `σ = ${nl(sigma)}` : `μ = ${nl(mu)}`;
                const givenLatex = kind === "grens" ? `\\mu=${nlLatex(mu)},\\ \\sigma=${nlLatex(sigma)}` : kind === "mu" ? `\\sigma=${nlLatex(sigma)}` : `\\mu=${nlLatex(mu)}`;
                const uLatex = U === "g" ? "g" : U === "μ" ? "\\mu" : "\\sigma";
                const ans = nl(roundTo(trueU, D), D);
                const story = spec.story || null;
                const P0 = { mu, sigma, p, a: bound };

                const label = story ? story.short(P0) : `${givenHtml}, ${eqHtml}: ${U} = ?`;
                const equationLatex = story ? `\\text{${story.short(P0).replace(/%/g, "\\%")}}` : `${givenLatex},\\ ${eqLatex}:\\quad ${uLatex}=\\ ?`;
                const storyHtml = story ? `${story.text(P0)} <span style="color:var(--text-soft)">(Rond af op ${D} ${D === 1 ? "decimaal" : "decimalen"}.)</span>` : "";

                const vars = { "μ": mu, "σ": sigma, z: (bound - mu) / sigma };
                if (kind === "grens") vars.g = bound;
                const pert = Object.assign({}, vars);
                if (kind === "grens") pert.g = bound + 0.6 * sigma;
                else if (kind === "mu") pert["μ"] = mu + 0.6 * sigma;
                else pert["σ"] = sigma * 1.35;
                pert.z = ((kind === "grens" ? pert.g : bound) - pert["μ"]) / pert["σ"];

                // Veelgemaakte fouten bij het eindantwoord
                const wrongFinals = [];
                const zW = invNormStd(1 - leftP);
                const tailMsg = side === "gt"
                    ? `Let op: invnorm en normcdf rekenen met de kans links van de grens. Bij P(X &gt; …) = ${nl(p)} hoort links ${nl(roundTo(1 - p, 6))}.`
                    : `Let op de kant: P(X &lt; …) = ${nl(p)} is de kans links van de grens, dus gebruik ${nl(p)} (niet ${nl(roundTo(1 - p, 6))}).`;
                if (kind === "grens") wrongFinals.push({ value: roundTo(mu + sigma * zW, D), msg: tailMsg });
                if (kind === "mu") {
                    wrongFinals.push({ value: roundTo(bound + sigma * zL, D), msg: `Let op het teken én de kant: z = (grens − μ) / σ, dus μ = grens − z · σ, met z = invnorm(${pt(leftP)}) (de kans links van de grens).` });
                }
                if (kind === "sigma" && (bound - mu) / zW > 0) wrongFinals.push({ value: roundTo((bound - mu) / zW, D), msg: tailMsg });

                const sideTxt = side === "lt" ? "links" : "rechts";
                const nwPick = side === "lt" ? "P(X ≤ a)" : "P(X ≥ a)";
                const P = {
                    category, kind, side, p, mu, sigma, bound, U, trueU, D, decimals: D, story,
                    unknown: U,
                    ctx: { dist: { type: "norm" }, vars },
                    perturbCtx: { dist: { type: "norm" }, vars: pert },
                    label, equationLatex, storyHtml, eqHtml, ans,
                    exampleEqHtml: eqHtml,
                    wrongFinals,
                    btnHtml: story ? `${story.icon} ${story.short(P0)}` : `${givenHtml}: ${eqHtml}`,
                    eqHint: () => `Deze vergelijking klopt niet. Controleer de kant (${sideTxt} van de grens) en de kans ${nl(p)}. Onthoud: invnorm en normcdf werken met de kans links van de grens.`
                };

                const solveTxt = kind === "grens"
                    ? `Kansrekenen-app → Normale verdeling → μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende → kies het symbool voor ${nwPick} en vul rechts de kans ${pt(p)} in. De NumWorks berekent de grens: ${String(+bound.toPrecision(7))}.`
                    : `Kansrekenen-app → Normale verdeling → vul ${kind === "mu" ? "σ = " + pt(sigma) : "μ = " + pt(mu)} in en laat ${U} leeg → Volgende → kies het symbool voor ${nwPick} en vul de grens ${pt(bound)} én de kans ${pt(p)} in. De NumWorks berekent ${U} = ${String(+trueU.toPrecision(7))}.`;
                const solveTxtHidden = kind === "grens"
                    ? `Kansrekenen-app → Normale verdeling → μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende → kies het symbool voor ${nwPick} en vul rechts de kans ${pt(p)} in. De NumWorks berekent dan de grens.`
                    : `Kansrekenen-app → Normale verdeling → laat ${U} leeg → Volgende → vul de grens én de kans in. De NumWorks berekent dan ${U}.`;
                const eqNumWorks = kind === "grens" ? `g = invnorm(${pt(leftP)}, ${pt(mu)}, ${pt(sigma)})`
                    : kind === "mu" ? `normcdf(${pt(bound)}, μ, ${pt(sigma)}) = ${pt(leftP)}` : `normcdf(${pt(bound)}, ${pt(mu)}, σ) = ${pt(leftP)}`;
                const zAlt = kind === "grens" ? "" : `of met z: z = invnorm(${pt(leftP)}) ≈ ${nl(roundTo(zL, 3), 3)} en ${kind === "mu" ? `(${nl(bound)} − μ) / ${nl(sigma)}` : `(${nl(bound)} − ${nl(mu)}) / σ`} = z`;
                const where = kind === "grens"
                    ? `Bij de grens g ligt ${pct(p)} ${sideTxt} van g, dus g ligt ${(side === "lt") === (p < 0.5) ? "links" : "rechts"} van μ = ${nl(mu)}.`
                    : kind === "mu"
                        ? `${sideTxt[0].toUpperCase() + sideTxt.slice(1)} van ${nl(bound)} ligt ${pct(p)}, dus μ ligt ${mu > bound ? "rechts" : "links"} van ${nl(bound)}.`
                        : `${sideTxt[0].toUpperCase() + sideTxt.slice(1)} van ${nl(bound)} ligt ${pct(p)}; μ = ${nl(mu)} staat vast, σ bepaalt hoe breed de kromme is.`;

                P.explanations = [
                    {
                        title: "Stap 1: De opgave",
                        body: story ? story.text(P0) : `${X} is normaal verdeeld met ${kind === "mu" ? "onbekende μ en σ = " + nl(sigma) : kind === "sigma" ? "μ = " + nl(mu) + " en onbekende σ" : "μ = " + nl(mu) + " en σ = " + nl(sigma)}. Gegeven: ${eqHtml}. Bereken ${U}.`,
                        rule: "Bij een onbekende grens, μ of σ stel je eerst een kansvergelijking op."
                    },
                    {
                        title: "Stap 2: Schets",
                        body: `${where} Arceer het bekende gebied (${pct(p)}) en zet een vraagteken bij ${U}.`,
                        rule: "Kleine kans links → grens links van μ; kleine kans rechts → grens rechts van μ."
                    },
                    {
                        title: "Stap 3: Vergelijking",
                        body: `De kansvergelijking is ${eqHtml}. ` + (side === "gt" ? `Links van de grens ligt dus ${nl(roundTo(leftP, 6))}. ` : "") +
                            (kind === "grens" ? `Voor de NumWorks: ${eqNumWorks}.` : `Op de NumWorks: Kansrekenen-app, laat ${U} leeg en vul bij ${nwPick} de grens ${pt(bound)} en de kans ${pt(p)} in. (Als vergelijking: ${eqNumWorks}.)`) + (zAlt ? ` (${zAlt}.)` : ""),
                        rule: "invnorm en normcdf rekenen altijd met de kans links van de grens."
                    },
                    {
                        title: "Stap 4: NumWorks & oplossen",
                        body: `${solveTxt} Afgerond: <strong>${U} ≈ ${ans}</strong>.`,
                        hiddenBody: `${kind === "grens" ? `Kansrekenen-app → Normale verdeling → μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende. Kies daarna zelf het juiste symbool en vul de kans in.` : `Kansrekenen-app → Normale verdeling → vul ${kind === "mu" ? "σ = " + pt(sigma) : "μ = " + pt(mu)} in en laat ${U} leeg → Volgende. Ga daarna zelf verder.`} Rond zelf af op ${D} ${D === 1 ? "decimaal" : "decimalen"} en schrijf het antwoord op: ${U} ≈ …`,
                        rule: "Rond pas aan het eind af, op het gevraagde aantal decimalen."
                    }
                ];
                P.banners = [
                    [],
                    [`Bekend: ${givenHtml}${kind === "grens" ? "" : ", grens " + nl(bound)}`, `Gebied ${sideTxt} van de grens: ${pct(p)}`, `<strong>Onbekend: ${U}</strong>`],
                    [`<strong>${eqHtml}</strong>`].concat(side === "gt" ? [`kans links van de grens: ${nl(roundTo(leftP, 6))}`] : [])
                        .concat([kind === "grens" ? `NumWorks: ${eqNumWorks}` : `NumWorks: ${U} leeg laten, ${nwPick.replace("a", pt(bound))} = ${pt(p)}`]).concat(zAlt ? [`<span style="color:var(--text-soft)">${zAlt}</span>`] : []),
                    [kind === "grens" ? `NumWorks (Kansrekenen): ${nwPick.replace("a", String(+bound.toPrecision(7)))} = ${pt(p)}` : `NumWorks (Kansrekenen): ${U} = ${String(+trueU.toPrecision(7))}`,
                     `<strong style="color: var(--emerald-dark);">${U} ≈ ${ans}</strong>`]
                ];
                P.explanations[3].valueBody = `${solveTxt} Rond dit zelf af op ${D} ${D === 1 ? "decimaal" : "decimalen"} en schrijf op: ${U} ≈ …`;
                P.bannersValue = [null, null, null, [P.banners[3][0], `Rond nu zelf af en schrijf op: ${U} ≈ … (${D} ${D === 1 ? "decimaal" : "decimalen"})`]];
                P.notebook = [`${X} is <strong>normaal</strong> verdeeld met ${kind === "mu" ? "σ = " + nl(sigma) + " (μ onbekend)" : kind === "sigma" ? "μ = " + nl(mu) + " (σ onbekend)" : "μ = " + nl(mu) + " en σ = " + nl(sigma)}`,
                              eqHtml,
                              `${U === "g" ? '<span class="math-var">g</span>' : U} ≈ ${ans}`];
                P.paramSpec = normalParamSpec(mu, sigma, kind === "grens" ? null : U,
                    `Bekijk nu in het animatiescherm hoe je dit oplost met de NumWorks. Schrijf daarna het antwoord op: ${U} ≈ … (afgerond op ${D} ${D === 1 ? "decimaal" : "decimalen"}).`);
                P.bannersHidden = [null, null, null, [kind === "grens" ? `Kansrekenen-app → Normale verdeling: μ = ${pt(mu)}, σ = ${pt(sigma)} → Volgende` : `Parameters: μ = ${kind === "mu" ? "?" : pt(mu)}, σ = ${kind === "sigma" ? "?" : pt(sigma)}`, kind === "grens" ? `Kies nu zelf het juiste symbool en vul de kans in` : `Ga nu zelf verder op je NumWorks: kies het symbool en vul in wat je weet`, `Lees de uitkomst af en schrijf zelf op: ${U} ≈ … (${D} ${D === 1 ? "decimaal" : "decimalen"})`]];
                return P;
            }

            function generateAppl(categoryChoice, mode) {
                const cats = ["Grens links", "Grens rechts", "Onbekende μ", "Onbekende σ", "Gemengd+"];
                const cat = categoryChoice === "mixed" ? randChoice(cats) : categoryChoice;
                const kindFor = c => c === "Grens links" || c === "Grens rechts" ? "grens" : c === "Onbekende μ" ? "mu" : c === "Onbekende σ" ? "sigma" : randChoice(["grens", "mu", "sigma"]);
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                for (let tries = 0; tries < 80; tries++) {
                    const kind = kindFor(cat);
                    let spec;
                    if (useStory) {
                        const opts = APPL_STORIES.filter(s => s.kind === kind && (cat !== "Grens links" || s.side === "lt") && (cat !== "Grens rechts" || s.side === "gt"));
                        if (!opts.length) continue;
                        const st = randChoice(opts);
                        spec = { kind, side: st.side, p: randChoice(st.ps), D: st.D, story: st };
                        if (kind === "grens") { spec.mu = randChoice(st.mus); spec.sigma = randChoice(st.sigmas); }
                        if (kind === "mu") { spec.sigma = randChoice(st.sigmas); spec.a = randChoice(st.as); }
                        if (kind === "sigma") { spec.mu = randChoice(st.mus); spec.a = spec.mu + randChoice(st.deltas); }
                    } else {
                        const side = cat === "Grens links" ? "lt" : cat === "Grens rechts" ? "gt" : randChoice(["lt", "gt"]);
                        const small = randChoice([0.01, 0.02, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
                        const p = Math.random() < 0.8 ? small : roundTo(1 - small, 2);
                        spec = { kind, side, p, D: 1 };
                        if (kind === "grens") { spec.mu = randInt(4, 40) * 5; spec.sigma = randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15]); }
                        if (kind === "mu") { spec.sigma = randChoice([2, 3, 4, 5, 6, 8, 10]); spec.a = randInt(4, 40) * 5; }
                        if (kind === "sigma") {
                            spec.mu = randInt(4, 40) * 5;
                            const leftP = side === "lt" ? p : 1 - p;
                            const d = randInt(2, 15);
                            spec.a = spec.mu + (leftP < 0.5 ? -d : d);
                        }
                    }
                    const P = buildApplProblem(cat, spec);
                    if (P && Number.isFinite(P.trueU) && Math.abs((roundTo(P.trueU * Math.pow(10, P.D), 6) % 1) - 0.5) > 0.02) return P;
                }
                return buildApplProblem(cat, { kind: "grens", side: "lt", p: 0.05, mu: 50, sigma: 4, D: 1 });
            }

            function parseCustomAppl(latex) {
                let s;
                try { s = normalizeFormulaLatex(latex); } catch (e) { return null; }
                const num = re => { const m = s.match(re); return m ? parseFloat(m[1].replace(",", ".")) : null; };
                const mu = num(/μ=(-?\d+(?:[.,]\d+)?)/), sigma = num(/σ=(\d+(?:[.,]\d+)?)/);
                const m = s.match(/P\(X([<>≤≥])(g|-?\d+(?:\.\d+)?)\)=(\d*\.?\d+)/);
                if (!m) return null;
                const side = (m[1] === "<" || m[1] === "≤") ? "lt" : "gt";
                const p = parseFloat(m[3]);
                if (!(p > 0 && p < 1)) return null;
                let spec;
                if (m[2] === "g") { if (mu === null || !(sigma > 0)) return null; spec = { kind: "grens", side, p, mu, sigma }; }
                else if (mu === null && sigma > 0) spec = { kind: "mu", side, p, sigma, a: parseFloat(m[2]) };
                else if (mu !== null && sigma === null) spec = { kind: "sigma", side, p, mu, a: parseFloat(m[2]) };
                else return null;
                spec.D = 1;
                return buildApplProblem("Eigen invoer", spec);
            }

            // ---------- Animatiescherm ----------
            function applChart(P, opts) {
                const { mu, sigma, kind, bound, side } = P;
                const labels = kind === "mu"
                    ? [{ v: mu, txt: "μ = ?", color: "#dc2626", bold: true }]
                    : [{ v: mu, txt: `μ = ${nl(mu)}`, bold: true }];
                if (kind === "sigma") labels.push({ v: mu + sigma, txt: "σ = ?", color: "#dc2626", bold: true });
                const chart = buildNormalChart(mu, sigma, Object.assign({ labels }, opts || {}));
                return chart;
            }
            function applShade(P, chart, ms) {
                const big = 1e9;
                if (P.side === "lt") chart.shade(-big, P.bound, null, ms, false);
                else chart.shade(P.bound, big, null, ms, true);
            }
            function applDecorate(P, chart) {
                chart.marker(P.bound, P.kind === "grens" ? "g = ?" : nl(P.bound));
                const lo = P.side === "lt" ? chart.xmin : P.bound, hi = P.side === "lt" ? P.bound : chart.xmax;
                chart.areaLabel(lo, hi, pct(P.p));
            }
            function applQuestionChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                if (P.story) return [ctx.chipBox([{ html: P.label, type: "group" }], { badge: "gevraagd", animCls: a })];
                const items = [];
                if (P.kind !== "mu") items.push(ctx.chipBox([{ html: `μ = ${nl(P.mu)}`, type: "num" }], { animCls: a }));
                if (P.kind !== "sigma") items.push(ctx.chipBox([{ html: `σ = ${nl(P.sigma)}`, type: "num" }], { animCls: a }));
                items.push(ctx.chipBox([{ html: P.eqHtml, type: "var2" }], { badge: "gegeven", animCls: a }));
                items.push(ctx.chipBox([{ html: `${P.U} = ?`, type: "group" }], { badge: "gevraagd", animCls: a }));
                return items;
            }

            function renderApplPrev(P, k, ctx) {
                const boxes = k === 0 ? applQuestionChips(P, ctx, false)
                    : k === 1 ? [ctx.chipBox([{ html: `gebied ${P.side === "lt" ? "links" : "rechts"}: ${pct(P.p)}`, type: "var2" }], { animCls: "none" }), ctx.chipBox([{ html: `onbekend: ${P.U}`, type: "group" }], { animCls: "none" })]
                    : [ctx.chipBox([{ html: P.eqHtml, type: "var1" }], { animCls: "none" })];
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            function renderApplStep(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                if (k === 0) { col.appendChild(chipsRow(ctx, applQuestionChips(P, ctx, true))); return; }
                if (k === 1) {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    const chart = applChart(P);
                    chart.svg.classList.add("anim-enter");
                    col.appendChild(chart.svg);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); applShade(P, chart, 800 * (ctx.speed || 1)); }, 500);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(4); applDecorate(P, chart); }, 1400);
                    return;
                }
                if (k === 2) {
                    const row = chipsRow(ctx, [ctx.chipBox([{ html: P.eqHtml, type: "var1" }], { badge: "kansvergelijking", animCls: "anim-enter" })]);
                    col.appendChild(row);
                    const chart = applChart(P);
                    applShade(P, chart, 0);
                    applDecorate(P, chart);
                    col.appendChild(chart.svg);
                    ctx.schedule(() => {
                        if (!ctx.silent) ctx.Sound.ping(3);
                        row.appendChild(ctx.dot("→"));
                        const txt = P.kind === "grens"
                            ? `<span class="math-var">g</span> = invnorm(${pt(P.side === "lt" ? P.p : roundTo(1 - P.p, 6))}, ${pt(P.mu)}, ${pt(P.sigma)})`
                            : `${P.U} leeg, P(X ${P.side === "lt" ? "≤" : "≥"} ${pt(P.bound)}) = ${pt(P.p)}`;
                        row.appendChild(ctx.chipBox([{ html: txt, type: "var2" }], { badge: "NumWorks", animCls: "anim-flip" }));
                    }, 900);
                    return;
                }
                // k === 3: NumWorks, daarna pas het antwoord
                if (ctx.hideCalc) {
                    nwParamsOnly(ctx, col, "Normale verdeling", [
                        { sym: "μ", desc: "Gemiddelde", val: P.kind === "mu" ? "" : pt(P.mu) },
                        { sym: "σ", desc: "Standaardafwijking", val: P.kind === "sigma" ? "" : pt(P.sigma) }
                    ], "Laat een veld leeg om de bijbehorende waarde te berekenen.",
                    P.kind === "grens" ? `<span class="math-var">g</span> ≈ …` : `${P.U} ≈ …`, P.kind === "grens" ? "kies zelf het symbool en vul de kans in" : "ga zelf verder op je NumWorks");
                    return;
                }
                const reveal = ctx.progressive();
                const leftP = P.side === "lt" ? P.p : roundTo(1 - P.p, 6);
                let tEnd;
                if (P.kind === "grens") {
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
                        cs = nwCalcScreen("Normale verdeling", `μ = ${pt(P.mu)} σ = ${pt(P.sigma)}`, P.side === "lt" ? "le" : "ge", chart.svg, ["le", "range", "ge"]);
                        cs.setOpen(true);
                        col.appendChild(cs.el);
                    }, 2150);
                    ctx.schedule(() => { cs.setOpen(false); cs.setResult(pt(P.p)); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                    ctx.schedule(() => {
                        cs.fillInputs(ctx.hideCalc ? "?" : String(+P.bound.toPrecision(7)));
                        if (P.side === "lt") chart.fill(-1e9, P.bound); else chart.fill(P.bound, 1e9);
                        if (!ctx.silent) ctx.Sound.ping(4);
                        reveal();
                    }, 3800);
                    tEnd = 4600;
                } else {
                    // Onbekende μ of σ: dat veld leeg laten, op het rekenscherm grens én kans invullen
                    const isMu = P.kind === "mu";
                    const ps = nwParamScreen("Normale verdeling", [
                        { sym: "μ", desc: "Gemiddelde", val: isMu ? "" : pt(P.mu) },
                        { sym: "σ", desc: "Standaardafwijking", val: isMu ? pt(P.sigma) : "" }
                    ], "Laat een veld leeg om de bijbehorende waarde te berekenen.");
                    col.appendChild(ps.el);
                    ps.select(0);
                    ctx.schedule(() => ps.fill(0), 450);
                    ctx.schedule(() => { ps.select(1); ps.fill(1); if (!ctx.silent) ctx.Sound.step(); }, 1000);
                    ctx.schedule(() => { ps.select(2); }, 1550);
                    let cs = null, chart = null;
                    // In de grijze balk staat alleen de bekende parameter; de berekende komt onder de grafiek
                    const knownTxt = isMu ? `σ = ${pt(P.sigma)}` : `μ = ${pt(P.mu)}`;
                    ctx.schedule(() => {
                        if (!ctx.silent) ctx.Sound.step();
                        col.innerHTML = "";
                        chart = nwNormChart(P.mu, P.sigma);
                        chart.svg.style.opacity = "0";
                        chart.svg.style.transition = "opacity 0.4s ease";
                        cs = nwCalcScreen("Normale verdeling", knownTxt, P.side === "lt" ? "le" : "ge", chart.svg, ["le", "range", "ge"]);
                        cs.setOpen(true);
                        col.appendChild(cs.el);
                    }, 2150);
                    ctx.schedule(() => { cs.setOpen(false); cs.fillInputs(pt(P.bound)); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                    ctx.schedule(() => { cs.setResult(pt(P.p)); if (!ctx.silent) ctx.Sound.ping(3); }, 3600);
                    ctx.schedule(() => {
                        cs.footer(`${P.U}=${String(+P.trueU.toPrecision(10))}`);
                        chart.svg.style.opacity = "1";
                        if (P.side === "lt") chart.fill(-1e9, P.bound); else chart.fill(P.bound, 1e9);
                        if (!ctx.silent) ctx.Sound.ping(4);
                        reveal();
                    }, 4400);
                    tEnd = 5200;
                }
                ctx.schedule(() => {
                    reveal();
                    const name = P.U === "g" ? '<span class="math-var">g</span>' : P.U;
                    if (ctx.hideAnswer) {
                        col.appendChild(ctx.chipBox([{ html: `${name} ≈ …`, type: "one" }], { badge: "rond nu zelf af en schrijf het antwoord op", animCls: "anim-enter" }));
                    } else {
                        if (!ctx.silent) ctx.Sound.success();
                        col.appendChild(ctx.chipBox([{ html: `${name} ≈ ${P.ans}`, type: "var1" }], { badge: `antwoord (${P.D} ${P.D === 1 ? "decimaal" : "decimalen"})`, animCls: "anim-enter" }));
                    }
                }, tEnd);
            }

            /* =================================================================
               NORMAAL + BINOMIAAL (gecombineerd)
               Deel 1: X normaal verdeeld → kans p;  Deel 2: Y binomiaal met die p
               ================================================================= */
            const COMBO_STORIES = [
                { icon: "🥚", name: "eieren", mus: [60, 62], sigmas: [4, 5], side: "gt", as: [65, 66, 68], ns: [10, 12],
                  intro: (m, s) => `Het gewicht van eieren is normaal verdeeld met μ = ${nl(m)} gram en σ = ${nl(s)} gram.`,
                  def: a => `Een ei heet groot als het meer dan ${nl(a)} gram weegt.`,
                  part2: n => `Een doos bevat ${n} willekeurige eieren.`,
                  subj: "een willekeurig ei", phraseN: a => `meer dan ${nl(a)} gram weegt`, shortN: a => `ei zwaarder dan ${nl(a)} g`,
                  pWhat: "een willekeurig ei groot is",
                  unit: "grote eieren", xdesc: "het aantal grote eieren", success: "een groot ei",
                  xspec: { groups: [["groot", "grote"], ["ei", "eieren", "eier"]], forbid: ["klein", "kleine", "niet"] } },
                { icon: "📏", name: "lange mannen", mus: [182], sigmas: [7], side: "gt", as: [190, 192, 195], ns: [10, 20],
                  intro: (m, s) => `De lengte van volwassen mannen is normaal verdeeld met μ = ${nl(m)} cm en σ = ${nl(s)} cm.`,
                  def: a => `Een man heet lang als hij langer is dan ${nl(a)} cm.`,
                  part2: n => `In een groep zitten ${n} willekeurige mannen.`,
                  subj: "een willekeurige man", phraseN: a => `langer is dan ${nl(a)} cm`, shortN: a => `man langer dan ${nl(a)} cm`,
                  pWhat: "een willekeurige man lang is",
                  unit: "lange mannen", xdesc: "het aantal lange mannen", success: "een lange man",
                  xspec: { groups: [["lang", "lange", "langer"], ["man", "mannen"]], forbid: ["kort", "korte", "niet"] } },
                { icon: "🍬", name: "afgekeurde pakken", mus: [1005], sigmas: [4, 5], side: "lt", as: [998, 1000], ns: [20, 30],
                  intro: (m, s) => `Het gewicht van pakken suiker is normaal verdeeld met μ = ${nl(m)} gram en σ = ${nl(s)} gram.`,
                  def: a => `Een pak wordt afgekeurd als het minder dan ${nl(a)} gram weegt.`,
                  part2: n => `Een winkel ontvangt een doos met ${n} willekeurige pakken.`,
                  subj: "een willekeurig pak", phraseN: a => `minder dan ${nl(a)} gram weegt`, shortN: a => `pak lichter dan ${nl(a)} g`,
                  pWhat: "een willekeurig pak wordt afgekeurd",
                  unit: "afgekeurde pakken", xdesc: "het aantal afgekeurde pakken", success: "een afgekeurd pak",
                  xspec: { groups: [["afgekeurd", "afgekeurde", "afkeur"], ["pak", "pakken"]], forbid: ["goedgekeurd", "goedgekeurde", "niet"] } },
                { icon: "💡", name: "lampen", mus: [1200], sigmas: [150], side: "lt", as: [950, 1000], ns: [10, 20],
                  intro: (m, s) => `De levensduur van een lamp is normaal verdeeld met μ = ${nl(m)} uur en σ = ${nl(s)} uur.`,
                  def: a => `Een lamp gaat vroeg kapot als hij minder dan ${nl(a)} uur meegaat.`,
                  part2: n => `Een school koopt ${n} willekeurige lampen.`,
                  subj: "een willekeurige lamp", phraseN: a => `minder dan ${nl(a)} uur meegaat`, shortN: a => `lamp korter dan ${nl(a)} uur`,
                  pWhat: "een willekeurige lamp vroeg kapot gaat",
                  unit: "lampen die vroeg kapot gaan", xdesc: "het aantal lampen dat vroeg kapot gaat", success: "een lamp die vroeg kapot gaat",
                  xspec: { groups: [["vroeg"], ["kapot", "stuk", "defect"]] } },
                { icon: "🥤", name: "ondervulde flessen", mus: [1510], sigmas: [8, 10], side: "lt", as: [1495, 1500], ns: [20, 30],
                  intro: (m, s) => `De inhoud van flessen frisdrank is normaal verdeeld met μ = ${nl(m)} ml en σ = ${nl(s)} ml.`,
                  def: a => `Een fles is ondervuld als hij minder dan ${nl(a)} ml bevat.`,
                  part2: n => `Een krat bevat ${n} willekeurige flessen.`,
                  subj: "een willekeurige fles", phraseN: a => `minder dan ${nl(a)} ml bevat`, shortN: a => `fles minder dan ${nl(a)} ml`,
                  pWhat: "een willekeurige fles ondervuld is",
                  unit: "ondervulde flessen", xdesc: "het aantal ondervulde flessen", success: "een ondervulde fles",
                  xspec: { groups: [["ondervuld", "ondervulde", "onderguld"], ["fles", "flessen"]], forbid: ["niet", "goed"] } },
                { icon: "🧠", name: "hoge IQ-scores", mus: [100], sigmas: [15], side: "gt", as: [115, 120, 125], ns: [25, 32],
                  intro: () => `IQ-scores zijn normaal verdeeld met μ = 100 en σ = 15.`,
                  def: a => `Iemand heeft een hoge score als zijn IQ hoger is dan ${nl(a)}.`,
                  part2: n => `In een klas zitten ${n} willekeurige leerlingen.`,
                  subj: "een willekeurig persoon", phraseN: a => `een IQ hoger dan ${nl(a)} heeft`, shortN: a => `IQ hoger dan ${nl(a)}`,
                  pWhat: "een willekeurig persoon een hoge score heeft",
                  unit: "leerlingen met een hoge score", xdesc: "het aantal leerlingen met een hoge score", success: "een leerling met een hoge score",
                  xspec: { groups: [["hoog", "hoge", "hoger"]], forbid: ["laag", "lage", "niet"] } }
            ];

            function deepReplace(obj, from, to, seen) {
                seen = seen || new Set();
                if (!obj || typeof obj !== "object" || seen.has(obj)) return;
                seen.add(obj);
                for (const key of Object.keys(obj)) {
                    if (["ctx", "perturbCtx", "story", "nextStage", "prevStage", "pObj", "ev", "nw"].includes(key)) continue;
                    const v = obj[key];
                    if (typeof v === "string") obj[key] = v.split(from).join(to);
                    else if (v && typeof v === "object") deepReplace(v, from, to, seen);
                }
            }

            function buildCombo(category, cs, mu, sigma, a, n, bev) {
                const XS = '<span class="math-var">X</span>', YS = '<span class="math-var">Y</span>';
                const fullText = `${cs.intro(mu, sigma)} ${cs.def(a)} ${cs.part2(n)}`;
                // ---- Deel 1: normale verdeling → kans p ----
                const normStory = {
                    icon: cs.icon, intro: cs.intro, subj: cs.subj,
                    lt: x => cs.phraseN(x), gt: x => cs.phraseN(x), range: (x, y) => cs.phraseN(x),
                    short: { lt: x => cs.shortN(x), gt: x => cs.shortN(x), range: x => cs.shortN(x) }
                };
                const P1 = MOD93.build(category, mu, sigma, { type: cs.side, a }, normStory);
                const r3 = P1.rounded, r4 = nl(roundTo(P1.target, 4), 4);
                deepReplace(P1, r3, r4);
                deepReplace(P1, "3 decimalen", "4 decimalen");
                P1.rounded = r4;
                P1.decimals = 4;
                P1.acceptDecimals = [3, 4];
                P1.combo = "norm";
                P1.stageName = "normale verdeling → kans p";
                P1.label = `${cs.icon} deel 1: p = kans dat ${cs.pWhat}`;
                P1.equationLatex = `\\text{${cs.icon} ${cs.name}: deel 1 (kans p) en deel 2 (binomiaal)}`;
                P1.btnHtml = `${cs.icon} ${cs.name}`;
                P1.storyHtml = `${fullText} <strong>Deel 1:</strong> bereken de kans p dat ${cs.pWhat}. <span style="color:var(--text-soft)">(Rond af op 4 decimalen; reken straks verder met de exacte waarde op je NumWorks.)</span>`;
                const p = P1.target;
                // ---- Deel 2: binomiale verdeling met die p ----
                const binStory = { icon: cs.icon, unit: cs.unit, xdesc: cs.xdesc, success: cs.success, xspec: cs.xspec, text: () => fullText };
                const pObj = { value: p, shown: roundTo(p, 4) };
                const P2 = MOD92.build(category, n, pObj, bev, binStory);
                const origEventHint = P2.eventHint, origValueHint = P2.valueHint;
                deepReplace(P2, XS, YS);
                deepReplace(P2, `p = ${nl(roundTo(p, 4))}`, `p ≈ ${nl(roundTo(p, 4))}`);
                P2.v = "Y"; P2.xVar = "Y";
                P2.combo = "binom";
                P2.stageName = "binomiale verdeling met p uit deel 1";
                P2.category = category;
                P2.ctx = { dist: { type: "binom", n, p }, dists: { Y: { type: "binom", n, p }, X: { type: "norm" } }, vars: { "μ": mu, "σ": sigma } };
                P2.eventHint = v => origEventHint(v).split(XS).join(YS) + " Let op: in deel 2 gebruik je Y (het aantal); X is de normale verdeling uit deel 1.";
                P2.valueHint = (v, tol) => origValueHint(v, tol).split(XS).join(YS);
                P2.label = `${cs.icon} deel 2: kans op ${P2.words}`;
                P2.storyHtml = `${fullText} <strong>Deel 2:</strong> bereken met p uit deel 1 de kans op ${P2.words}. <span style="color:var(--text-soft)">(Rond af op 3 decimalen.)</span>`;
                P2.stageMsg = `Deel 1 goed: p ≈ ${r4}. Gebruik deze kans nu in deel 2: benoem eerst wat Y telt.`;
                // uitkomst met afgeronde p (3 of 4 decimalen) ook goed rekenen
                P2.altTargets = [3, 4].map(d => MOD92.build(category, n, { value: roundTo(p, d) }, bev, null).target);
                P2.extraTol = Math.max(...P2.altTargets.map(t => Math.abs(t - P2.target))) + 1e-9;
                const nGiven = n;
                P2.paramSpec.check = (vals) => {
                    const t = s0 => String(s0).replace(/\s+/g, "").replace(",", ".");
                    const nv = parseFloat(t(vals[0])), ps = t(vals[1]), pv = parseFloat(ps);
                    if (!Number.isFinite(nv)) return { status: "wrong", msg: "Vul bij n een getal in: het aantal herhalingen." };
                    if (!/^\d*\.?\d+$/.test(ps)) return { status: "wrong", msg: "Vul bij p de kans uit deel 1 in, bijvoorbeeld 0,2266." };
                    if (Math.abs(nv - nGiven) > 1e-9) return { status: "wrong", msg: "n klopt niet. n is het aantal keer dat het experiment wordt herhaald (in deel 2)." };
                    const dec = ps.includes(".") ? ps.split(".")[1].length : 0;
                    if (Math.abs(pv - (1 - p)) < 0.0006) return { status: "wrong", msg: "Dat is de kans op het tegenovergestelde. p is de kans op een succes uit deel 1." };
                    if (Math.abs(pv - p) <= 0.5 * Math.pow(10, -dec) + 1e-9) {
                        if (dec < 3) return { status: "wrong", msg: "Gebruik p met minstens 3 decimalen, of beter: de exacte waarde uit deel 1." };
                        return { status: "ok" };
                    }
                    return { status: "wrong", msg: "p klopt niet. p is de kans die je in deel 1 hebt uitgerekend." };
                };
                P2.paramSpec.askMsg = "Goed opgeschreven! Vul nu de parameters in: n = … en p = de kans uit deel 1.";
                P1.nextStage = P2; P2.prevStage = P1;
                P1.comboStoryHtml = `${fullText} <strong>a.</strong> Bereken de kans p dat ${cs.pWhat} (4 decimalen). <strong>b.</strong> Bereken met deze p de kans op ${P2.words} (3 decimalen).`;
                return P1;
            }

            function generateCombo(category) {
                for (let tries = 0; tries < 80; tries++) {
                    const cs = randChoice(COMBO_STORIES);
                    const mu = randChoice(cs.mus), sigma = randChoice(cs.sigmas), a = randChoice(cs.as);
                    const n = randInt(cs.ns[0], cs.ns[1]);
                    const p = cs.side === "gt" ? 1 - normCdf(a, mu, sigma) : normCdf(a, mu, sigma);
                    if (!(n * p >= 1.2 && p > 0.03 && p < 0.6)) continue;
                    const sd = Math.sqrt(n * p * (1 - p));
                    const k = Math.max(1, Math.min(n - 1, Math.round(n * p + (Math.random() * 2 - 1) * Math.max(1, sd))));
                    const type = randChoice(["ge", "le", "eq", "gt", "lt", "ge", "le"]);
                    if ((type === "lt" && k < 2) || (type === "gt" && k > n - 2)) continue;
                    const P1 = buildCombo(category, cs, mu, sigma, a, n, { type, a: k });
                    const t2 = P1.nextStage.target;
                    if (t2 > 0.03 && t2 < 0.97 && Math.abs((roundTo(p * 1e4, 6) % 1) - 0.5) > 0.02) return P1;
                }
                return buildCombo(category, COMBO_STORIES[0], 62, 4, 65, 10, { type: "ge", a: 3 });
            }

            const COMBO_CAT = "Normaal + binomiaal";
            const comboDispatch = (P, fnName, fallback, args) => {
                if (P && P.combo === "norm") return MOD93[fnName](...args);
                if (P && P.combo === "binom") return MOD92[fnName](...args);
                return fallback(...args);
            };

            const APP = {
                categories: [
                    { name: "Grens links", icon: "⬅️", cls: "bg-slate-50 border-slate-200" },
                    { name: "Grens rechts", icon: "➡️", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Onbekende μ", icon: "🎯", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Onbekende σ", icon: "📐", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "Gemengd+", icon: "✨", cls: "bg-purple-50/50 border-purple-200" },
                    { name: COMBO_CAT, icon: "🔗", cls: "bg-rose-50/50 border-rose-200" }
                ],
                generate: (cat, mode) => (cat === COMBO_CAT || (cat === "mixed" && Math.random() < 1 / 6)) ? generateCombo(COMBO_CAT) : generateAppl(cat, mode),
                parseCustom: parseCustomAppl,
                customError: "Voer een kansvergelijking in, bijvoorbeeld μ = 50, σ = 4, P(X < g) = 0.05 (grens), σ = 4, P(X < 1000) = 0.02 (μ onbekend) of μ = 1510, P(X < 1500) = 0.04 (σ onbekend).",
                // Gecombineerde opgaven gebruiken de animaties en controles van 9.3 (deel 1) en 9.2 (deel 2)
                renderStep: (P, k, ctx) => comboDispatch(P, "renderStep", renderApplStep, [P, k, ctx]),
                renderPrev: (P, k, ctx) => comboDispatch(P, "renderPrev", renderApplPrev, [P, k, ctx]),
                autoplayExtra: (P, k) => comboDispatch(P, "autoplayExtra", (P0, k0) => k0 === 1 ? 1600 : k0 === 2 ? 1100 : k0 === 3 ? 5000 : 300, [P, k]),
                checkStep: (raw, P, q) => comboDispatch(P, "checkStep", (r0, P0, q0) => checkEqStep(r0, P0, q0.steps.length === 0, q0), [raw, P, q]),
                maxUnlocked: (P, q) => comboDispatch(P, "maxUnlocked", (P0, q0) => q0.calcShown ? 3 : q0.steps.length > 0 ? 2 : 1, [P, q]),
                lockHint: (P, q, k) => comboDispatch(P, "lockHint", (P0, q0, k0) => k0 === 2 ? "Schrijf eerst zelf de kansvergelijking op, bijvoorbeeld P(X &lt; g) = 0,05."
                    : (q0.steps.length ? "Vul eerst zelf μ en σ in." : "Schrijf eerst de kansvergelijking op en vul daarna μ en σ in."), [P, q, k]),
                emptyMsg: "Voer eerst een stap in. Begin met de kansvergelijking, bijvoorbeeld P(X < g) = 0,05.",
                solvedSuffix: "Dit is het juiste antwoord, afgerond zoals gevraagd."
            };
            APP.EXAMPLES = [
                buildApplProblem("Grens links", { kind: "grens", side: "lt", p: 0.05, mu: 50, sigma: 4 }),
                buildApplProblem("Grens links", { kind: "grens", side: "lt", p: 0.2, mu: 120, sigma: 15 }),
                buildApplProblem("Grens links", { kind: "grens", side: "lt", p: 0.05, mu: 1005, sigma: 4, story: APPL_STORIES[0] }),

                buildApplProblem("Grens rechts", { kind: "grens", side: "gt", p: 0.1, mu: 50, sigma: 4 }),
                buildApplProblem("Grens rechts", { kind: "grens", side: "gt", p: 0.25, mu: 80, sigma: 6 }),
                buildApplProblem("Grens rechts", { kind: "grens", side: "gt", p: 0.1, mu: 182, sigma: 7, story: APPL_STORIES[1] }),

                buildApplProblem("Onbekende μ", { kind: "mu", side: "lt", p: 0.02, sigma: 4, a: 1000 }),
                buildApplProblem("Onbekende μ", { kind: "mu", side: "gt", p: 0.15, sigma: 5, a: 60 }),
                buildApplProblem("Onbekende μ", { kind: "mu", side: "lt", p: 0.02, sigma: 3, a: 150, story: APPL_STORIES[3] }),

                buildApplProblem("Onbekende σ", { kind: "sigma", side: "lt", p: 0.04, mu: 1510, a: 1500 }),
                buildApplProblem("Onbekende σ", { kind: "sigma", side: "gt", p: 0.1, mu: 70, a: 80 }),
                buildApplProblem("Onbekende σ", { kind: "sigma", side: "gt", p: 0.1, mu: 30, a: 38, story: APPL_STORIES[6] }),

                buildCombo(COMBO_CAT, COMBO_STORIES[0], 62, 4, 65, 10, { type: "ge", a: 3 }),
                buildCombo(COMBO_CAT, COMBO_STORIES[2], 1005, 4, 1000, 20, { type: "le", a: 2 }),
                buildCombo(COMBO_CAT, COMBO_STORIES[1], 182, 7, 190, 15, { type: "gt", a: 2 }),

                buildApplProblem("Gemengd+", { kind: "grens", side: "gt", p: 0.02, mu: 100, sigma: 15, story: APPL_STORIES[2] }),
                buildApplProblem("Gemengd+", { kind: "mu", side: "gt", p: 0.9, sigma: 150, a: 1000, story: APPL_STORIES[4] }),
                buildApplProblem("Gemengd+", { kind: "sigma", side: "lt", p: 0.05, mu: 1510, a: 1500, story: APPL_STORIES[5] })
            ];
            // Verkenmodus: van de gecombineerde voorbeelden ook deel 2 apart kunnen bekijken
            APP.EXAMPLES.filter(P => P.nextStage).forEach(P => {
                const P2 = P.nextStage;
                P2.btnHtml = `${P.btnHtml} (deel 2)`;
                P.btnHtml = `${P.btnHtml} (deel 1)`;
                APP.EXAMPLES.splice(APP.EXAMPLES.indexOf(P) + 1, 0, P2);
            });
