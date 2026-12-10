            /* =================================================================
               6. OPGAVEN 1.4 — WISKUNDIGE MODELLEN
                  Lineair of niet (ongelijke stappen), een lineair model
                  opstellen en gebruiken, het geldigheidsgebied van een model,
                  twee modellen vergelijken (snijpunt)
               ================================================================= */
            const CTX14C = [
                { key: "plant", icon: "🌱", yv: "h", xv: "w", yHead: "h (cm)", xHead: "w (weken)", desc: "De hoogte van een plant is een paar keer gemeten. h is de hoogte in cm en w is het aantal weken",
                  lin: () => ({ a: randChoice([1.5, 2, 2.5, 3]), b: randChoice([4, 6, 8, 10]) }), xs: [[0, 2, 3, 6], [1, 2, 5, 7], [0, 3, 4, 8]] },
                { key: "oven", icon: "🔥", yv: "T", xv: "t", yHead: "T (graden)", xHead: "t (minuten)", desc: "Een oven warmt op. T is de temperatuur in graden en t is de tijd in minuten",
                  lin: () => ({ a: randChoice([8, 10, 12, 15]), b: 20 }), xs: [[0, 2, 5, 6], [1, 3, 4, 8], [0, 1, 4, 6]] },
                { key: "huur", icon: "🚲", yv: "K", xv: "d", yHead: "K (euro)", xHead: "d (dagen)", money: true, desc: "Een verhuurbedrijf heeft een prijslijst voor e-bikes. K is de huurprijs in euro en d is het aantal dagen",
                  lin: () => ({ a: randChoice([12.5, 15, 17.5, 20]), b: randChoice([10, 20, 25]) }), xs: [[1, 2, 4, 7], [1, 3, 5, 6], [2, 3, 6, 10]] },
                { key: "spaar", icon: "🐷", yv: "S", xv: "j", yHead: "S (euro)", xHead: "j (jaren)", money: true, desc: "Het saldo op een spaarrekening is af en toe opgeschreven. S is het saldo in euro en j is het aantal jaren",
                  lin: () => ({ a: randChoice([40, 50, 75, 120]), b: randChoice([200, 500, 800]) }), xs: [[0, 1, 3, 4], [0, 2, 3, 6], [1, 2, 4, 5]] }
            ];
            const CTX14M = [
                { key: "waterkoker", icon: "🫖", yv: "T", xv: "t", yHead: "T (graden)", xHead: "t (minuten)", desc: "Een waterkoker verwarmt water. T is de temperatuur in graden en t is de tijd in minuten",
                  gen: () => { const a = randChoice([8, 10, 12, 15]), b = randChoice([12, 15, 18, 20]), x1 = randChoice([1, 2]), x2 = x1 + randChoice([3, 4]); let x0 = x2 + randInt(1, 2); while (a * x0 + b > 100) x0--; if (x0 === x2 || x0 === x1) x0 = x1 + 1; return { a, b, x1, x2, x0 }; },
                  meas: (x, y) => `Na ${fmt(x)} minuten is het water ${fmt(y)} graden.`, ask: x => `Hoe warm is het water volgens het model na ${fmt(x)} minuten?`, ans: (x, y) => `Na ${fmt(x)} minuten is het water ${fmt(y)} graden.` },
                { key: "tank", icon: "🚗", yv: "B", xv: "s", yHead: "B (liter)", xHead: "s (km)", desc: "Een auto rijdt een lange rit. B is de hoeveelheid benzine in de tank in liter en s is het aantal gereden kilometers",
                  gen: () => { const a = randChoice([-0.05, -0.06, -0.08]), b = randChoice([45, 50, 55, 60]), x1 = randChoice([100, 150, 200]), x2 = x1 + randChoice([200, 250, 300]); let x0 = x2 + randChoice([100, 150, 200]); while (a * x0 + b < 3) x0 -= 50; return { a, b, x1, x2, x0 }; },
                  meas: (x, y) => `Na ${fmt(x)} km zit er nog ${fmt(y)} liter benzine in de tank.`, ask: x => `Hoeveel liter benzine zit er volgens het model nog in de tank na ${fmt(x)} km?`, ans: (x, y) => `Na ${fmt(x)} km zit er nog ${fmt(y)} liter in de tank.` },
                { key: "accu", icon: "🔋", yv: "B", xv: "t", yHead: "B (procent)", xHead: "t (uur)", desc: "Een laptop staat aan. B is de lading van de accu in procent en t is de tijd in uren",
                  gen: () => { const a = randChoice([-5, -6, -8]), b = 100, x1 = randChoice([1, 2]), x2 = x1 + randChoice([3, 4]); let x0 = x2 + randInt(2, 4); while (a * x0 + b < 4) x0--; return { a, b, x1, x2, x0 }; },
                  meas: (x, y) => `Na ${fmt(x)} uur is de accu nog ${fmt(y)}% vol.`, ask: x => `Hoeveel procent is de accu volgens het model nog vol na ${fmt(x)} uur?`, ans: (x, y) => `Na ${fmt(x)} uur is de accu nog ${fmt(y)}% vol.` },
                { key: "schoen", icon: "👟", yv: "m", xv: "l", yHead: "m (maat)", xHead: "l (cm)", xmin: 18, ymin: 28, desc: "Een schoenenwinkel gebruikt een model om bij de lengte van een voet de schoenmaat te vinden. m is de schoenmaat en l is de voetlengte in cm",
                  gen: () => { const a = 1.5, b = randChoice([1, 2, 3]), x1 = randChoice([22, 23, 24]), x2 = x1 + randChoice([2, 4]); let x0 = randChoice([21, 25, 27, 28, 29]); if (x0 === x1 || x0 === x2) x0 = x2 + 1; return { a, b, x1, x2, x0 }; },
                  meas: (x, y) => `Bij een voetlengte van ${fmt(x)} cm hoort maat ${fmt(y)}.`, ask: x => `Welke maat hoort volgens het model bij een voetlengte van ${fmt(x)} cm?`, ans: (x, y) => `Bij ${fmt(x)} cm hoort maat ${fmt(y)}.` }
            ];
            const CTX14D = [
                { key: "watertank", icon: "🛢️", yv: "V", xv: "t", yHead: "V (liter)", xHead: "t (minuten)", desc: "Een watertank loopt leeg. V is de hoeveelheid water in liter en t is de tijd in minuten",
                  gen: () => { const a = randChoice([-20, -25, -40, -50, -60]), s = randChoice([12, 15, 16, 20, 24, 25, 30]); return { a, b: -a * s, lim: 0 }; },
                  why: "Het model werkt zolang er water in de tank zit.", when: "wanneer de tank leeg is", done: "is de tank leeg" },
                { key: "bad", icon: "🛁", yv: "V", xv: "t", yHead: "V (liter)", xHead: "t (minuten)", desc: "Een bad wordt gevuld. V is de hoeveelheid water in liter en t is de tijd in minuten",
                  gen: () => { for (;;) { const a = randChoice([8, 10, 12, 15]), b = randChoice([10, 20, 30]), lim = randChoice([120, 150, 180]); const s = (lim - b) / a; if (isTerminating(s) && Number.isInteger(+(s * 100).toFixed(6))) return { a, b, lim }; } },
                  why: lim => `Het bad is vol als er ${fmt(lim)} liter in zit; daarna wordt de kraan dichtgedraaid.`, when: "wanneer het bad vol is", done: "is het bad vol" },
                { key: "accu", icon: "🔋", yv: "B", xv: "t", yHead: "B (procent)", xHead: "t (uur)", desc: "Een telefoon wordt gebruikt zonder op te laden. B is de lading van de accu in procent en t is de tijd in uren",
                  gen: () => ({ a: -randChoice([5, 8, 12.5, 16, 20]), b: 100, lim: 0 }),
                  why: "Het model werkt tot de accu leeg is.", when: "wanneer de accu leeg is", done: "is de accu leeg" },
                { key: "sneeuw", icon: "⛄", yv: "h", xv: "t", yHead: "h (cm)", xHead: "t (uur)", desc: "Een sneeuwlaag smelt in de zon. h is de dikte van de sneeuwlaag in cm en t is de tijd in uren",
                  gen: () => { const a = -randChoice([1.5, 2, 2.5, 4]), s = randChoice([6, 8, 10, 12]); return { a, b: +(-a * s).toFixed(6), lim: 0 }; },
                  why: "Het model werkt tot alle sneeuw gesmolten is.", when: "wanneer de sneeuw gesmolten is", done: "is alle sneeuw gesmolten" }
            ];
            const CTX14V = [
                { key: "bellen", icon: "📞", yv: "K", xv: "m", yHead: "K (euro)", xHead: "m (minuten)", money: true, better: "min", thing: "abonnement",
                  desc: "Je kiest tussen twee belabonnementen. K is de prijs per maand in euro en m is het aantal belminuten per maand",
                  gen: () => ({ aL: randChoice([0.1, 0.15]), aH: randChoice([0.25, 0.3]), s: randChoice([40, 50, 60, 80, 100]), bH: randChoice([0, 5, 6, 8, 10]) }),
                  eqQ: "Bij hoeveel belminuten per maand zijn de abonnementen even duur?", even: "even duur",
                  pickQ: s => `Welk abonnement is goedkoper als je meer dan ${fmt(s)} minuten per maand belt?` },
                { key: "busje", icon: "🚐", yv: "K", xv: "d", yHead: "K (euro)", xHead: "d (km)", money: true, better: "min", thing: "verhuurder",
                  desc: "Je huurt een busje voor één dag bij verhuurder A of B. K is de prijs in euro en d is het aantal gereden kilometers",
                  gen: () => ({ aL: randChoice([0.2, 0.25]), aH: randChoice([0.4, 0.5]), s: randChoice([100, 150, 200, 250]), bH: randChoice([25, 30, 40]) }),
                  eqQ: "Bij hoeveel kilometer zijn de verhuurders even duur?", even: "even duur",
                  pickQ: s => `Welke verhuurder is goedkoper als je meer dan ${fmt(s)} km rijdt?` },
                { key: "sport", icon: "🏋️", yv: "K", xv: "n", yHead: "K (euro)", xHead: "n (keer)", money: true, better: "min", thing: "sportschool",
                  desc: "Je vergelijkt twee sportscholen. K is de prijs in euro voor een half jaar en n is het aantal keer dat je gaat",
                  gen: () => ({ aL: randChoice([3, 4]), aH: randChoice([6, 7.5]), s: randChoice([8, 10, 12, 16, 20]), bH: 0 }),
                  eqQ: "Bij hoeveel keer sporten zijn de sportscholen even duur?", even: "even duur",
                  pickQ: s => `Welke sportschool is goedkoper als je vaker dan ${fmt(s)} keer gaat?` },
                { key: "kaars", icon: "🕯️", yv: "L", xv: "t", yHead: "L (cm)", xHead: "t (uur)", better: "max", thing: "kaars",
                  desc: "Twee kaarsen worden tegelijk aangestoken. L is de lengte in cm en t is de tijd in uren",
                  gen: () => { const aL = -randChoice([2, 2.5, 3]), aH = -randChoice([1, 1.2, 1.5]), s = randChoice([4, 5, 6, 8]); return { aL, aH, s, bH: randChoice([15, 18, 20, 24]) }; },
                  eqQ: "Na hoeveel uur zijn de kaarsen even lang?", even: "even lang",
                  pickQ: s => `Welke kaars is langer als ze meer dan ${fmt(s)} uur branden?` }
            ];
            const CAT14 = ["Lineair of niet?", "Model opstellen", "Geldigheid", "Twee modellen"];
            const TYPE14 = { "Lineair of niet?": "check", "Model opstellen": "model", "Geldigheid": "dom", "Twee modellen": "cmp" };

            // Tekst uit het invoerveld (bijv. "niet lineair" of "A")
            function plainText(raw) {
                return String(raw || "").replace(/\\(?:text|mathrm|textrm|operatorname|mathit)\{([^}]*)\}/g, " $1 ").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}\\]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
            }
            const soft14 = t => `<span style="color:var(--text-soft)">${t}</span>`;
            const tdS = "border:1px solid #cbd5e1; padding:2px 8px; text-align:center; min-width:34px;";
            // Tabel met de stukken: Δx, Δy en Δy/Δx (n = aantal ingevulde quotiënten)
            function ivTableHtml(P, nQ, showQ) {
                const n = P.xs.length - 1;
                const cell = (v, hl) => `<td style="${tdS}${hl ? " background:#fffbeb; font-weight:700;" : ""}">${v}</td>`;
                let h = `<table style="border-collapse:collapse; margin:4px 0; background:#fff;"><tr><th style="${tdS} background:#f1f5f9">stuk</th>`;
                for (let i = 0; i < n; i++) h += `<td style="${tdS} background:#f1f5f9">${fmt(P.xs[i])} → ${fmt(P.xs[i + 1])}</td>`;
                h += `</tr><tr><th style="${tdS}">Δ${vHtml(P.xv)}</th>` + P.dxs.map(v => cell(fmt(v))).join("") + `</tr>`;
                h += `<tr><th style="${tdS}">Δ${vHtml(P.yv)}</th>` + P.dys.map(v => cell(fmt(v))).join("") + `</tr>`;
                if (showQ) h += `<tr><th style="${tdS} background:#fef3c7">Δ${vHtml(P.yv)} / Δ${vHtml(P.xv)}</th>` + P.rcs.map((v, i) => cell(i < nQ ? numHtml(v) : "…", true)).join("") + `</tr>`;
                return h + `</table>`;
            }
            function win14(xlo, xhi, ys, yFloor, C) {
                let ylo = yFloor !== undefined ? yFloor : Math.min(0, ...ys), yhi = Math.max(...ys);
                const ystep = niceStep((yhi - ylo) || 1, 6);
                ylo = Math.floor(ylo / ystep + 1e-9) * ystep; yhi = Math.ceil(yhi / ystep - 1e-9) * ystep;
                if (yhi <= Math.max(...ys) + 1e-9) yhi += ystep * 0.5;
                return { xmin: xlo, xmax: xhi, ymin: ylo, ymax: yhi, xstep: niceStep(xhi - xlo, 7), ystep, W: 300, H: 210, xlab: C ? C.xHead : "x", ylab: C ? C.yHead : "y" };
            }

            function buildP14(category, spec) {
                const type = TYPE14[category];
                const C = spec.ctx || null;
                const yv = C ? C.yv : "y", xv = C ? C.xv : "x";
                const P = { category, type, yv, xv, story: C, ctx14: C, money: Boolean(C && C.money) };
                const tag = C ? C.icon + " " : "";

                // ---------- Lineair of niet? ----------
                if (type === "check") {
                    const xs = spec.xs, ys = spec.ys;
                    const dxs = xs.slice(1).map((x, i) => +(x - xs[i]).toFixed(6)), dys = ys.slice(1).map((y, i) => +(y - ys[i]).toFixed(6));
                    const rcs = dys.map((d, i) => +(d / dxs[i]).toFixed(10));
                    const linear = rcs.every(r => near(r, rcs[0], 1e-9));
                    Object.assign(P, { xs, ys, dxs, dys, rcs, linear, a: rcs[0], b: +(ys[0] - rcs[0] * xs[0]).toFixed(10), pts: [[xs[0], ys[0]], [xs[1], ys[1]]], needRc: false });
                    P.tableHtml = valueTableHtml(xv, yv, xs, ys, { xHead: C ? C.xHead : xv, yHead: C ? C.yHead : yv, money: P.money });
                    P.storyHtml = `${C ? C.desc + "." : "Gegeven is de tabel."}${P.tableHtml}<strong>Onderzoek of het verband tussen ${xv} en ${yv} lineair is. Zo ja, stel een formule op.</strong> ${soft14("(Let op: de stappen in de tabel zijn niet gelijk.)")}`;
                    const firstDiff = rcs.findIndex(r => !near(r, rcs[0], 1e-9));
                    P.verdict = linear ? `Δ${vHtml(yv)} / Δ${vHtml(xv)} is bij elk stuk ${numHtml(rcs[0])}: het verband is lineair.`
                        : `Δ${vHtml(yv)} / Δ${vHtml(xv)} is niet overal gelijk (${numHtml(rcs[firstDiff - 1])} en ${numHtml(rcs[firstDiff])}): het verband is niet lineair.`;
                    P.formulaHtml = linear ? linHtml(P.a, P.b, yv, xv) : null;
                    P.label = `lineair?`;
                    P.equationLatex = `\\text{${tag}lineair?}`;
                    P.btnHtml = `${tag}${xv}: ${xs.map(fmt).join(", ")}`;
                    const ivLines = rcs.map((r, i) => `${fmt(xs[i])} → ${fmt(xs[i + 1])}: &nbsp; a = Δ${vHtml(yv)} / Δ${vHtml(xv)} = ${fmt(dys[i])} / ${fmt(dxs[i])} = ${numHtml(r)}`);
                    const bLine = linear ? `${fmt(ys[0])} = ${numHtml(P.a)} · ${fmt(xs[0])} + b &nbsp;→&nbsp; b = ${numHtml(P.b)}` : null;
                    P.notebook = ivLines.concat([P.verdict]).concat(linear ? [bLine, `<strong>${P.formulaHtml}</strong>`] : [`<strong>niet lineair</strong>`]);
                    const rule = "Lineair betekent: Δy / Δx is overal gelijk. Bij ongelijke stappen vergelijk je de toename per 1, niet de toename per stap.";
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: P.storyHtml.replace(/<table[\s\S]*<\/table>/, " "), rule },
                        { title: "Stap 2: Δx en Δy", body: `Bereken bij elk stuk van de tabel hoeveel ${vHtml(xv)} en ${vHtml(yv)} toenemen.`, rule: "De stappen in de tabel zijn niet even groot. Daarom zegt de toename van y alleen nog niets." },
                        { title: "Stap 3: Δy / Δx", body: P.verdict, rule: "Deel bij elk stuk Δy door Δx: dat is de toename per 1." },
                        { title: "Stap 4: Conclusie", body: linear ? `${bLine}, dus ${P.formulaHtml}.` : "Het verband is niet lineair: de grafiek is geen rechte lijn.", rule: linear ? "Lineair: bereken b door een punt in te vullen in y = a · x + b." : "Niet lineair: er is geen formule y = a · x + b die bij alle waarden past." }
                    ];
                    P.banners = [[], [`Bereken bij elk stuk Δ${vHtml(xv)} en Δ${vHtml(yv)}.`], [P.verdict], [`<strong style="color:var(--emerald-dark)">${linear ? P.formulaHtml : "niet lineair"}</strong>`]];
                    return P;
                }

                // ---------- Model opstellen en gebruiken ----------
                if (type === "model") {
                    const { a, b, x1, x2, x0 } = spec;
                    const y1 = +(a * x1 + b).toFixed(6), y2 = +(a * x2 + b).toFixed(6), target = +(a * x0 + b).toFixed(6);
                    Object.assign(P, { a, b, x1, x2, x0, y1, y2, target, pts: [[x1, y1], [x2, y2]], needRc: true, decimals: null });
                    const meas = C ? `${C.meas(x1, y1)} ${C.meas(x2, y2)}` : `Een lineair verband gaat door de punten ${ptHtml(x1, y1)} en ${ptHtml(x2, y2)}.`;
                    const ask = C ? C.ask(x0) : `Bereken y bij x = ${fmt(x0)}.`;
                    P.storyHtml = `${C ? C.desc + ". " : ""}${meas} Neem aan dat het verband lineair is. <strong>Stel een formule op voor ${yv}. ${ask}</strong>`;
                    P.formulaHtml = linHtml(a, b, yv, xv);
                    P.rcCalcHtml = `a = Δ${vHtml(yv)} / Δ${vHtml(xv)} = (${fmt(y2)} − ${fmt(y1)}) / (${fmt(x2)} − ${fmt(x1)}) = ${numHtml(a)}`;
                    P.bCalcHtml = `${fmt(y1)} = ${numHtml(a)} · ${fmt(x1)} + b &nbsp;→&nbsp; b = ${numHtml(b)}`;
                    P.substHtml = `${vHtml(yv)} = ${numHtml(a)} · ${x0 < 0 ? "(" + fmt(x0) + ")" : fmt(x0)} ${b < 0 ? "−" : "+"} ${numHtml(Math.abs(b))} = ${fmt(target)}`;
                    P.label = `${vHtml(yv)} = … en ${vHtml(yv)} bij ${vHtml(xv)} = ${fmt(x0)}`;
                    P.equationLatex = `\\text{${tag}${yv} bij ${xv} = ${fmt(x0)}}`;
                    P.btnHtml = `${tag}${ptHtml(x1, y1)}, ${ptHtml(x2, y2)}`;
                    P.notebook = [P.rcCalcHtml, P.bCalcHtml, `<strong>${P.formulaHtml}</strong>`, P.substHtml].concat(C ? [soft14(C.ans(x0, target))] : []);
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: P.storyHtml, rule: "Een wiskundig model is een formule die een situatie uit de werkelijkheid beschrijft." },
                        { title: "Stap 2: Richtingscoëfficiënt", body: `${P.rcCalcHtml}.`, rule: "De toename per 1 is de richtingscoëfficiënt a." },
                        { title: "Stap 3: Formule", body: `${P.bCalcHtml}, dus ${P.formulaHtml}.`, rule: "Vul een gegeven punt in om b te berekenen." },
                        { title: "Stap 4: Antwoord", body: `${P.substHtml}.${C ? " " + C.ans(x0, target) : ""}`, rule: "Gebruik het model: vul de gegeven waarde in de formule in." }
                    ];
                    P.banners = [[], [P.rcCalcHtml], [P.bCalcHtml, `<strong>${P.formulaHtml}</strong>`], [P.substHtml, C ? `<strong style="color:var(--emerald-dark)">${C.ans(x0, target)}</strong>` : `<strong style="color:var(--emerald-dark)">${vHtml(yv)} = ${fmt(target)}</strong>`]];
                    return P;
                }

                // ---------- Geldigheid van een model ----------
                if (type === "dom") {
                    const { a, b, lim } = spec;
                    const s = +((lim - b) / a).toFixed(10);
                    Object.assign(P, { a, b, y0: lim, lim, solution: s, decimals: null });
                    P.formulaHtml = linHtml(a, b, yv, xv, near(lim, 0) ? "ba" : undefined);
                    P.eqHtml = `${linRhsHtml(a, b, xv)} = ${fmt(lim)}`;
                    const why = typeof C.why === "function" ? C.why(lim) : C.why;
                    P.storyHtml = `${C.desc}. Er geldt het model ${P.formulaHtml}. ${why} <strong>Voor welke waarden van ${xv} is het model geldig?</strong> ${soft14(`(Bereken eerst ${C.when}.)`)}`;
                    P.domHtml = `0 ≤ ${vHtml(xv)} ≤ ${fmt(s)}`;
                    P.label = `geldig voor … ≤ ${vHtml(xv)} ≤ …`;
                    P.equationLatex = `\\text{${tag}geldig voor ? ≤ ${xv} ≤ ?}`;
                    P.btnHtml = `${tag}${P.formulaHtml}`;
                    const rows = [{ l: linRhsHtml(a, b, xv), r: fmt(lim) }];
                    if (!near(b, 0)) rows.push({ op: `${b > 0 ? "−" : "+"} ${numHtml(Math.abs(b))}`, l: termHtml(a, xv), r: fmt(lim - b) });
                    if (!near(a, 1)) rows.push({ op: `: ${a < 0 ? "(" + numHtml(a) + ")" : numHtml(a)}`, l: vHtml(xv), r: fmt(s) });
                    P.balRows = rows;
                    P.notebook = rows.map(r => `${r.l} = ${r.r}${r.op ? soft14(" &nbsp; (" + r.op + " aan beide kanten)") : ""}`)
                        .concat([soft14(`Bij ${xv} = ${fmt(s)} ${C.done}.`), `<strong>Het model is geldig voor ${P.domHtml}.</strong>`]);
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: P.storyHtml, rule: "Een model geldt meestal maar voor een deel van de waarden: het domein of geldigheidsgebied." },
                        { title: "Stap 2: Vergelijking", body: `De grens ligt bij ${vHtml(yv)} = ${fmt(lim)}: ${P.eqHtml}.`, rule: "Vul de grenswaarde in de formule in. Dan krijg je een vergelijking." },
                        { title: "Stap 3: Oplossing", body: rows.map(r => `${r.op ? "(" + r.op + ") → " : ""}${r.l} = ${r.r}`).join(" &nbsp; ") + ".", rule: "Balansmethode: doe aan beide kanten hetzelfde (of gebruik de NumWorks)." },
                        { title: "Stap 4: Geldig domein", body: `Het model begint bij ${vHtml(xv)} = 0 en ${C.done} bij ${vHtml(xv)} = ${fmt(s)}: het model is geldig voor ${P.domHtml}.`, rule: `Schrijf het domein op als 0 ≤ ${vHtml(xv)} ≤ …` }
                    ];
                    P.banners = [[], [`<strong>${P.eqHtml}</strong>`], rows.map((r, i) => i === rows.length - 1 ? `<strong>${r.l} = ${r.r}</strong>` : `${r.l} = ${r.r}`), [`<strong style="color:var(--emerald-dark)">${P.domHtml}</strong>`]];
                    return P;
                }

                // ---------- Twee modellen vergelijken ----------
                const { a1, b1, a2, b2 } = spec;
                const s = +((b2 - b1) / (a1 - a2)).toFixed(10), ys = +(a1 * s + b1).toFixed(6);
                Object.assign(P, { a1, b1, a2, b2, solution: s, ys, decimals: null });
                const nA = C ? "A" : "1", nB = C ? "B" : "2";
                P.fA = C ? `${vHtml(yv)}<sub>A</sub> = ${linRhsHtml(a1, b1, xv, "ba")}` : `${vHtml("y")} = ${linRhsHtml(a1, b1, xv)}`;
                P.fB = C ? `${vHtml(yv)}<sub>B</sub> = ${linRhsHtml(a2, b2, xv, "ba")}` : `${vHtml("y")} = ${linRhsHtml(a2, b2, xv)}`;
                P.eqHtml = `${linRhsHtml(a1, b1, xv)} = ${linRhsHtml(a2, b2, xv)}`;
                if (C) {
                    // na het snijpunt: kleinste rc is het laagst
                    const lowAfter = a1 < a2 ? "A" : "B";
                    P.answer = C.better === "min" ? lowAfter : (lowAfter === "A" ? "B" : "A");
                    P.storyHtml = `${C.desc}. Voor ${C.thing} A geldt ${P.fA} en voor ${C.thing} B geldt ${P.fB}. <strong>${C.eqQ} ${C.pickQ(s)}</strong> ${soft14("(Typ bij de laatste vraag A of B.)")}`;
                    P.conclHtml = `Bij ${vHtml(xv)} = ${fmt(s)} zijn ze ${C.even}. Daarna is ${C.thing} ${P.answer} ${C.better === "min" ? "goedkoper" : "langer"}.`;
                } else {
                    P.storyHtml = `Gegeven zijn de lijnen <i>k</i>: ${P.fA} en <i>m</i>: ${P.fB}. <strong>Bereken de coördinaten van het snijpunt.</strong>`;
                    P.conclHtml = `Het snijpunt is ${ptHtml(s, ys)}.`;
                }
                P.label = C ? `${vHtml(xv)} = ? en A of B` : `snijpunt (… , …)`;
                P.equationLatex = `\\text{${tag}${C ? "A of B?" : "snijpunt"}}`;
                P.btnHtml = `${tag}${linRhsHtml(a1, b1, xv)} = ${linRhsHtml(a2, b2, xv)}`;
                const L = { a: a1 - a2, b: b1 - b2 };
                const rows = [{ l: linRhsHtml(a1, b1, xv), r: linRhsHtml(a2, b2, xv) }];
                if (!near(a2, 0)) rows.push({ op: `${a2 > 0 ? "−" : "+"} ${termHtml(Math.abs(a2), xv)}`, l: linRhsHtml(L.a, b1, xv), r: fmt(b2) });
                if (!near(b1, 0)) rows.push({ op: `${b1 > 0 ? "−" : "+"} ${numHtml(Math.abs(b1))}`, l: termHtml(L.a, xv), r: fmt(b2 - b1) });
                if (!near(L.a, 1)) rows.push({ op: `: ${L.a < 0 ? "(" + numHtml(L.a) + ")" : numHtml(L.a)}`, l: vHtml(xv), r: fmt(s) });
                P.balRows = rows;
                P.nwFuncs = [{ expr: nwExpr(a1, b1), a: a1, b: b1 }, { expr: nwExpr(a2, b2), a: a2, b: b2 }];
                P.nwWin = nwWindow(C ? [0, s, s * 1.6] : [s - 4, s + 4], C ? [b1, b2, ys, a1 * s * 1.6 + b1, a2 * s * 1.6 + b2] : [ys - 6, ys + 6, b1, b2]);
                const ySub = `${vHtml("y")} = ${numHtml(a1)} · ${s < 0 ? "(" + fmt(s) + ")" : fmt(s)} ${b1 < 0 ? "−" : "+"} ${numHtml(Math.abs(b1))} = ${fmt(ys)}`;
                P.ySubHtml = ySub;
                P.notebook = rows.map(r => `${r.l} = ${r.r}${r.op ? soft14(" &nbsp; (" + r.op + " aan beide kanten)") : ""}`)
                    .concat(C ? [`<strong>${P.conclHtml}</strong>`] : [ySub, `<strong>${P.conclHtml}</strong>`]);
                P.explanations = [
                    { title: "Stap 1: De opgave", body: P.storyHtml, rule: "Twee modellen vergelijken: stel de formules aan elkaar gelijk." },
                    { title: "Stap 2: Vergelijking", body: `${P.eqHtml}.`, rule: "Waar de grafieken elkaar snijden, zijn de uitkomsten gelijk." },
                    { title: "Stap 3: NumWorks", body: `Grafieken-app: f(x) = ${nwExpr(a1, b1)} en g(x) = ${nwExpr(a2, b2)}. Grafiek → Berekenen → Snijpunt: x = ${fmtPt(s)}, y = ${fmtPt(ys)}.`,
                      hiddenBody: `Grafieken-app: voer f(x) = ${nwExpr(a1, b1)} en g(x) = ${nwExpr(a2, b2)} in. Ga naar Grafiek → Berekenen → Snijpunt en lees zelf x af. Of los de vergelijking op met de balansmethode.`,
                      rule: "Op de NumWorks gebruik je altijd x (en f(x)) in plaats van de letters uit de opgave." },
                    { title: "Stap 4: Conclusie", body: P.conclHtml + (C ? ` Na het snijpunt ligt de lijn met de kleinste richtingscoëfficiënt het laagst.` : ""), rule: C ? "Kijk na het snijpunt naar de richtingscoëfficiënten: welke grafiek stijgt (of daalt) het snelst?" : "Vul de x-coördinaat in een van de formules in om y te vinden." }
                ];
                P.banners = [[], [`<strong>${P.eqHtml}</strong>`], [`f(x) = ${nwExpr(a1, b1)} &nbsp; g(x) = ${nwExpr(a2, b2)}`, `Snijpunt: x = ${fmtPt(s)}, y = ${fmtPt(ys)}`], [`<strong style="color:var(--emerald-dark)">${P.conclHtml}</strong>`]];
                P.bannersHidden = [null, null, [`f(x) = ${nwExpr(a1, b1)} &nbsp; g(x) = ${nwExpr(a2, b2)}`, "Zoek zelf het snijpunt op je NumWorks, of gebruik de balansmethode."], null];
                return P;
            }

            // ---------- Generator ----------
            function genCheckYs(xs, lin, linear) {
                const ys = [+(lin.a * xs[0] + lin.b).toFixed(6)];
                const rcs = xs.slice(1).map(() => lin.a);
                if (!linear) {
                    const i = Math.random() < 0.7 ? xs.length - 2 : randInt(0, xs.length - 2);
                    const d = randChoice([0.5, 1, -0.5]) * (Math.abs(lin.a) >= 4 ? Math.round(Math.abs(lin.a) / 2) : 1);
                    rcs[i] = lin.a + (near(d, 0) ? 1 : d);
                }
                for (let i = 1; i < xs.length; i++) ys.push(+(ys[i - 1] + rcs[i - 1] * (xs[i] - xs[i - 1])).toFixed(6));
                return ys;
            }
            function generate14(categoryChoice, mode) {
                const cat = categoryChoice === "mixed" ? randChoice(CAT14) : categoryChoice;
                const type = TYPE14[cat];
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                if (type === "check") {
                    const linear = Math.random() < 0.5;
                    if (useStory) {
                        const C = randChoice(CTX14C), xs = randChoice(C.xs);
                        return buildP14(cat, { ctx: C, xs, ys: genCheckYs(xs, C.lin(), linear) });
                    }
                    const xs = randChoice([[0, 1, 3, 4], [1, 2, 4, 7], [-2, 0, 1, 4], [2, 3, 5, 8], [0, 2, 3, 7]]);
                    return buildP14(cat, { xs, ys: genCheckYs(xs, { a: randChoice([2, 3, -2, 1.5, 0.5, 4, -3]), b: randChoice([1, 3, -4, 5, 10]) }, linear) });
                }
                if (type === "model") {
                    if (useStory) { const C = randChoice(CTX14M); return buildP14(cat, Object.assign({ ctx: C }, C.gen())); }
                    for (;;) {
                        const x1 = randInt(-3, 3), x2 = x1 + randChoice([2, 3, 4]), a = randChoice([2, 3, -2, 0.5, 1.5, -4]), b = randInt(-6, 8), x0 = x2 + randInt(1, 4);
                        if (Number.isInteger(+(a * x1 + b).toFixed(6))) return buildP14(cat, { a, b, x1, x2, x0 });
                    }
                }
                if (type === "dom") { const C = randChoice(CTX14D); return buildP14(cat, Object.assign({ ctx: C }, C.gen())); }
                if (useStory) {
                    const C = randChoice(CTX14V), g = C.gen();
                    const bL = +(g.bH + (g.aH - g.aL) * g.s).toFixed(6);
                    const swap = Math.random() < 0.5;
                    return buildP14(cat, swap ? { ctx: C, a1: g.aH, b1: g.bH, a2: g.aL, b2: bL } : { ctx: C, a1: g.aL, b1: bL, a2: g.aH, b2: g.bH });
                }
                for (;;) {
                    const a1 = randChoice([2, 3, -1, 4, 0.5]), a2 = randChoice([-2, 1, -3, 5, 1.5]), s = randInt(-3, 6);
                    if (near(a1, a2) || s === 0) continue;
                    const b1 = randInt(-5, 8), b2 = +(b1 + (a1 - a2) * s).toFixed(6);
                    if (b1 !== 0 && b2 !== 0 && Number.isInteger(b2) && Math.abs(b2) <= 20) return buildP14(cat, { a1, b1, a2, b2 });
                }
            }

            // ---------- Nakijken: lineair of niet ----------
            // Welk stuk van de tabel rekent deze regel uit? { idx } of { err/warn }
            function ivOf(raw, P) {
                let parts;
                try { parts = parseChain(prepTwoPoint(raw)); } catch (e) { return null; }
                if (parts.length < 2 || parts[0].ast.op !== "var" || parts[0].ast.name !== "a") return null;
                let R = parts[1].ast, sign = 1;
                if (R.op === "neg") { R = R.expr; sign = -1; }
                if (R.op !== "/") return { parts, plain: true };
                let dy, dx;
                try { dy = sign * evalAst(R.left, { vars: {} }); dx = evalAst(R.right, { vars: {} }); } catch (e) { return { parts, bad: true }; }
                const n = P.xs.length - 1;
                let cands = [];
                for (let i = 0; i < n; i++) if ((near(dy, P.dys[i]) && near(dx, P.dxs[i])) || (near(-dy, P.dys[i]) && near(-dx, P.dxs[i]))) cands.push(i);
                // staan de getallen uit de tabel erin, bijv. (95 − 65) / (5 − 3)? Dan weten we precies welk stuk het is
                const pair = node => { if (node && node.op === "-" && literalInfo(node.left) && literalInfo(node.right)) return [literalInfo(node.left).value, literalInfo(node.right).value]; return null; };
                const px = pair(R.right);
                if (px && cands.length > 1) {
                    const exact = cands.filter(i => (near(px[0], P.xs[i + 1]) && near(px[1], P.xs[i])) || (near(px[0], P.xs[i]) && near(px[1], P.xs[i + 1])));
                    if (exact.length) cands = exact;
                }
                return { parts, cands, idx: cands.length ? cands[0] : undefined, dy, dx };
            }
            // Welk stuk krijgt deze regel, gegeven de stukken die al gedaan zijn?
            function ivPick(r, done) { if (!r || !r.cands || !r.cands.length) return undefined; const free = r.cands.find(i => !done.includes(i)); return free === undefined ? r.cands[0] : free; }
            function ivDone(P, q) {
                const out = [];
                q.steps.forEach(st => { const r = ivOf(st.latex, P); const i = ivPick(r, out); if (i !== undefined && !out.includes(i)) out.push(i); });
                return out;
            }
            function checkLinTable(raw, P, q) {
                const n = P.xs.length - 1;
                const done = ivDone(P, q);
                const vals = done.map(i => P.rcs[i]);
                const differ = vals.some(v => !near(v, vals[0], 1e-9));
                const first = `a = Δ${P.yv} / Δ${P.xv} = (${fmt(P.ys[1])} − ${fmt(P.ys[0])}) / (${fmt(P.xs[1])} − ${fmt(P.xs[0])}) = …`;
                const next = done.length < n ? [...Array(n).keys()].find(i => !done.includes(i)) : -1;
                const nextHint = next >= 0 ? `Neem nu het stuk van ${P.xv} = ${fmt(P.xs[next])} tot ${P.xv} = ${fmt(P.xs[next + 1])}.` : "";
                const txt = plainText(raw);
                if (/lineair/.test(txt) && !/[0-9=]/.test(raw)) {
                    const neg = /niet|geen/.test(txt);
                    if (neg) {
                        if (P.linear) return done.length < n ? { status: "warning", msg: `Reken eerst bij elk stuk Δ${P.yv} / Δ${P.xv} uit. ${done.length ? nextHint : "Begin met: " + first}` } : { status: "error", msg: `Kijk naar je berekeningen: Δ${P.yv} / Δ${P.xv} is steeds ${numHtml(P.a)}. Dan is het verband wél lineair.` };
                        if (differ) return { status: "solved" };
                        if (!done.length) return { status: "warning", msg: `Laat eerst met berekeningen zien dat Δ${P.yv} / Δ${P.xv} niet overal gelijk is. Begin met: ${first}` };
                        return { status: "warning", msg: `Tot nu toe is Δ${P.yv} / Δ${P.xv} steeds gelijk. Reken ook de andere stukken uit. ${nextHint}` };
                    }
                    if (P.linear) {
                        if (done.length < n) return { status: "warning", msg: `Dat kun je pas zeggen als je bij elk stuk Δ${P.yv} / Δ${P.xv} hebt uitgerekend. ${done.length ? nextHint : "Begin met: " + first}` };
                        return { status: "step", note: "lineair", msg: `Klopt! Stel nu de formule op: ${P.yv} = … · ${P.xv} + b. Vul een punt in om b te berekenen.` };
                    }
                    if (differ) return { status: "error", msg: `Kijk nog eens naar je berekeningen: Δ${P.yv} / Δ${P.xv} is niet overal gelijk.` };
                    return { status: "warning", msg: `Reken eerst bij elk stuk Δ${P.yv} / Δ${P.xv} uit. ${done.length ? nextHint : "Begin met: " + first}` };
                }
                const iv = ivOf(raw, P);
                if (iv) {
                    if (iv.plain) return { status: "warning", msg: `Laat zien welke kolommen je neemt: a = (… − …) / (… − …) = … ${done.length ? nextHint : "Bijvoorbeeld: " + first}` };
                    if (iv.bad) return { status: "error", msg: "Deze berekening kan ik niet uitrekenen. Controleer de haakjes." };
                    if (iv.idx === undefined) {
                        const xs = P.xs, ys = P.ys;
                        const nonAdj = xs.some((x, i) => xs.some((x2, j) => j > i + 1 && ((near(iv.dy, ys[j] - ys[i]) && near(iv.dx, x2 - x)) || (near(-iv.dy, ys[j] - ys[i]) && near(-iv.dx, x2 - x)))));
                        if (nonAdj) return { status: "warning", msg: `Vergelijk steeds twee kolommen die naast elkaar staan. Anders zie je niet of het tussendoor ook gelijk blijft. ${done.length ? nextHint : "Begin met: " + first}` };
                        const swap = P.dxs.findIndex((d, i) => near(iv.dy, d) && near(iv.dx, P.dys[i]));
                        if (swap >= 0) return { status: "error", msg: `Je hebt Δ${P.xv} / Δ${P.yv} gedaan. Deel de toename van ${P.yv} door de toename van ${P.xv}.` };
                        const dyOnly = P.dys.findIndex(d => near(Math.abs(iv.dy), Math.abs(d)));
                        if (dyOnly >= 0 && near(Math.abs(iv.dx), 1)) return { status: "error", msg: `Let op: de stap in ${P.xv} is hier ${fmt(P.dxs[dyOnly])}, niet 1. Deel Δ${P.yv} door Δ${P.xv}.` };
                        return { status: "error", msg: `Dat klopt niet. Neem twee kolommen naast elkaar: Δ${P.yv} = (rechts) − (links) en Δ${P.xv} = (rechts) − (links).` };
                    }
                    iv.idx = ivPick(iv, done);
                    if (done.includes(iv.idx)) return { status: "warning", msg: `Het stuk van ${P.xv} = ${fmt(P.xs[iv.idx])} tot ${fmt(P.xs[iv.idx + 1])} heb je al uitgerekend. ${nextHint}` };
                    const r = P.rcs[iv.idx];
                    for (let i = 1; i < iv.parts.length; i++) {
                        let v;
                        try { v = evalAst(iv.parts[i].ast, { vars: {} }); } catch (e) { return { status: "error", msg: e.message }; }
                        if (!near(v, r, 1e-9)) return { status: "error", msg: `${fmt(iv.dy)} / ${fmt(iv.dx)} is niet ${fmt(v)}. Reken het nog eens na.` };
                    }
                    const f = finalNum(iv.parts[iv.parts.length - 1].ast, r, "Δy / Δx");
                    if (f.warn) return { status: "warning", msg: f.warn };
                    if (!f.ok) return { status: "warning", msg: `${f.more} Zet de uitkomst achter een =-teken.` };
                    const note = `stuk ${fmt(P.xs[iv.idx])} → ${fmt(P.xs[iv.idx + 1])}`;
                    const nd = done.concat([iv.idx]);
                    const other = done.find(i => !near(P.rcs[i], r, 1e-9));
                    if (other !== undefined) return { status: "step", note, msg: `Goed gerekend! Hier is Δ${P.yv} / Δ${P.xv} = ${numHtml(r)}, maar van ${P.xv} = ${fmt(P.xs[other])} tot ${fmt(P.xs[other + 1])} was het ${numHtml(P.rcs[other])}. Wat betekent dat voor het verband? Typ je conclusie.` };
                    if (nd.length === n) return { status: "step", note, msg: `Goed! Δ${P.yv} / Δ${P.xv} is bij elk stuk ${numHtml(r)}: het verband is lineair. Stel nu de formule op: ${P.yv} = ${numHtml(r)} · ${P.xv} + b. Vul een punt in om b te berekenen.` };
                    const nx = [...Array(n).keys()].find(i => !nd.includes(i));
                    return { status: "step", note, msg: `Goed, Δ${P.yv} / Δ${P.xv} = ${numHtml(r)}. Neem nu het stuk van ${P.xv} = ${fmt(P.xs[nx])} tot ${P.xv} = ${fmt(P.xs[nx + 1])}.` };
                }
                const kind = lineKind(raw, P);
                if (kind && kind !== "rc") {
                    if (!P.linear && differ) return { status: "error", msg: `Δ${P.yv} / Δ${P.xv} is niet overal gelijk, dus het verband is niet lineair. Dan past er geen formule ${P.yv} = a · ${P.xv} + b bij de hele tabel.` };
                    if (done.length < n) return { status: "warning", msg: `Controleer eerst bij elk stuk van de tabel of Δ${P.yv} / Δ${P.xv} gelijk is (nog ${n - done.length} te gaan). ${done.length ? nextHint : "Begin met: " + first}` };
                    const res = checkTwoPointLine(raw, Object.assign({}, P, { needRc: false }), q);
                    if (res.status === "step" && res.note === "b") return Object.assign(res, { msg: `Goed, b = ${numHtml(P.b)}. Schrijf nu de formule op: ${P.yv} = …` });
                    return res;
                }
                if (done.length === n && P.linear) return { status: "warning", msg: `Stel de formule op: ${P.yv} = ${numHtml(P.a)} · ${P.xv} + b. Vul een punt in om b te berekenen.` };
                if (differ) return { status: "warning", msg: `Typ je conclusie: is het verband lineair of niet lineair?` };
                return { status: "warning", msg: done.length ? `Schrijf het volgende stuk op als a = (… − …) / (… − …) = … ${nextHint}` : `Bereken bij elk stuk van de tabel Δ${P.yv} / Δ${P.xv}. Begin met: ${first}` };
            }

            // ---------- Nakijken: model opstellen en gebruiken ----------
            function checkModel(raw, P, q) {
                const formDone = q.steps.some(st => lineKind(st.latex, P) === "formula");
                const kind = lineKind(raw, P);
                if (formDone) {
                    if (kind === "formula") return { status: "warning", msg: `De formule heb je al. Gebruik hem nu: vul ${P.xv} = ${fmt(P.x0)} in: ${P.yv} = …` };
                    if (!kind) return checkSubstLine(raw, P);
                }
                if (!kind) {
                    let parts = null;
                    try { parts = parseChain(stripEnd(raw)); } catch (e) { /* laat checkTwoPointLine de melding geven */ }
                    if (parts && parts[0].ast.op === "var" && parts[0].ast.name === P.yv && parts.length >= 2 && !collectVars(parts[1].ast).size)
                        return { status: "warning", msg: `Stel eerst de formule op (het model). Begin met de richtingscoëfficiënt: a = Δ${P.yv} / Δ${P.xv} = …` };
                }
                const res = checkTwoPointLine(raw, P, q);
                if (res.status === "solved") return { status: "step", note: "model", msg: `Goed, dat is het model: ${P.formulaHtml}. Beantwoord nu de vraag: vul ${P.xv} = ${fmt(P.x0)} in: ${P.yv} = …` };
                return res;
            }

            // ---------- Nakijken: geldigheid ----------
            function checkDom(raw, P, q) {
                const s = String(raw || "").replace(/\\leqslant|\\leq|\\le(?![a-zA-Z])|⩽/g, "≤").replace(/\\geqslant|\\geq|\\ge(?![a-zA-Z])|⩾/g, "≥").replace(/\\lt(?![a-zA-Z])/g, "<").replace(/\\gt(?![a-zA-Z])/g, ">");
                const C = P.ctx14, xv = P.xv;
                if (/[≤<≥>]/.test(s)) {
                    if (!q.valueFound) return { status: "warning", msg: `Bereken eerst met een vergelijking ${C.when}: ${P.eqHtml}` };
                    if (/[≥>]/.test(s)) return { status: "warning", msg: `Schrijf het op met het kleinste getal links: 0 ≤ ${xv} ≤ …` };
                    const pieces = s.split(/≤|</), ops = s.match(/≤|</g);
                    if (pieces.length !== 3) return { status: "warning", msg: `Schrijf het domein op als 0 ≤ ${xv} ≤ …` };
                    const mid = plainText(pieces[1]).replace(/\s/g, "");
                    if (mid !== xv.toLowerCase() || pieces[1].replace(/[^a-zA-Z]/g, "") !== xv) return { status: "warning", msg: `Zet de letter ${xv} in het midden: 0 ≤ ${xv} ≤ …${caseHint(pieces[1].replace(/[^a-zA-Z]/g, ""), xv)}` };
                    const num = str => { const p = parseChain(stripEnd(str)); if (p.length !== 1 || collectVars(p[0].ast).size) throw new Error(`Zet links en rechts van ${xv} alleen een getal.`); return evalAst(p[0].ast, { vars: {} }); };
                    let lo, hi;
                    try { lo = num(pieces[0]); hi = num(pieces[2]); } catch (e) { return { status: "error", msg: e.message }; }
                    if (!near(lo, 0)) return { status: "error", msg: `Het model begint bij ${xv} = 0. De linkergrens is dus 0.` };
                    if (!near(hi, P.solution, 1e-9)) return { status: "error", msg: `De rechtergrens klopt niet. Je hebt zelf berekend: bij ${xv} = ${fmt(P.solution)} ${C.done}.` };
                    if (ops.includes("<")) return { status: "warning", msg: `Gebruik ≤: bij ${xv} = 0 en bij ${xv} = ${fmt(P.solution)} klopt het model nog precies.` };
                    return { status: "solved" };
                }
                const res = checkEquationLine(raw, P, q);
                if (res.status === "solved") {
                    if (q.valueFound) return { status: "warning", msg: `Die heb je al. Schrijf nu op voor welke ${xv} het model geldig is: 0 ≤ ${xv} ≤ …` };
                    return { status: "step", valueFound: true, note: `${xv} = ${fmt(P.solution)}`, msg: `Goed! Bij ${xv} = ${fmt(P.solution)} ${C.done}. Voor welke waarden van ${xv} is het model dus geldig? Schrijf op: 0 ≤ ${xv} ≤ …` };
                }
                return res;
            }

            // ---------- Nakijken: twee modellen ----------
            function checkCmp(raw, P, q) {
                const C = P.ctx14, xv = P.xv, s = P.solution;
                const hasEq = q.steps.some(st => st.note === "vergelijking");
                const txt = plainText(raw);
                const toks = txt.split(/[^a-z]+/).filter(Boolean);
                const pick = toks.filter(t => t === "a" || t === "b");
                if (C && pick.length === 1 && !/[0-9=]/.test(raw)) {
                    if (!q.valueFound) return { status: "warning", msg: `Bereken eerst bij welke ${xv} ze ${C.even} zijn: ${P.eqHtml}` };
                    if (pick[0].toUpperCase() === P.answer) return { status: "solved" };
                    return { status: "error", msg: `Kijk na het snijpunt naar de richtingscoëfficiënten: ${C.thing} A heeft ${numHtml(P.a1)} en ${C.thing} B heeft ${numHtml(P.a2)}. Welke grafiek ligt na ${xv} = ${fmt(s)} ${C.better === "min" ? "het laagst" : "het hoogst"}?` };
                }
                let parts;
                try { parts = parseChain(stripEnd(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                const vs = new Set(); parts.forEach(pp => collectVars(pp.ast, vs));
                if (q.valueFound) {
                    if (C) return { status: "warning", msg: `${C.pickQ(s)} Typ A of B.` };
                    // kaal: y berekenen
                    if (parts[0].ast.op !== "var" || parts[0].ast.name !== "y") return { status: "warning", msg: `Bereken nu y: vul ${xv} = ${fmt(s)} in een van de formules in: y = …` };
                    if (parts.length < 2) return { status: "warning", msg: `Zet achter y = de berekening.` };
                    for (let i = 1; i < parts.length; i++) {
                        const v2 = collectVars(parts[i].ast);
                        if (v2.has(xv)) return { status: "warning", msg: `Vul ${xv} = ${fmt(s)} in: schrijf het getal op de plaats van ${xv}${s < 0 ? ", met haakjes eromheen" : ""}.` };
                        if (v2.size) return { status: "warning", msg: "Achter het =-teken horen alleen getallen." };
                        let v;
                        try { v = evalAst(parts[i].ast, { vars: {} }); } catch (e) { return { status: "error", msg: e.message }; }
                        if (!near(v, P.ys, 1e-9)) return { status: "error", msg: `Dat klopt niet. Vul ${xv} = ${fmt(s)} in: ${P.ySubHtml.replace(/ = [^=]*$/, "")}.` };
                    }
                    if (literalInfo(parts[parts.length - 1].ast)) return { status: "solved" };
                    return { status: "step", msg: "Goed ingevuld! Reken het nu uit: y = …" };
                }
                if (parts.length === 1) return { status: "warning", msg: `Stel de twee formules aan elkaar gelijk: ${hasEq ? "…" : P.eqHtml}` };
                if (vs.has(P.yv) || (C && (vs.has("A") || vs.has("B")))) return { status: "warning", msg: `Stel de twee formules aan elkaar gelijk. Dan staat er een vergelijking met alleen ${xv}: ${P.eqHtml}` };
                for (const v of vs) if (v !== xv) return { status: "warning", msg: `Gebruik alleen de letter ${xv}.${caseHint(v, xv)}` };
                if (parts.length > 2) return { status: "warning", msg: "Schrijf per regel één vergelijking op (één =-teken). Zet de volgende stap op een nieuwe regel." };
                const Lt = parts[0].ast, Rt = parts[1].ast;
                if (Lt.op === "var" && Lt.name === xv && literalInfo(Rt)) {
                    const lit = literalInfo(Rt);
                    if (!hasEq) return near(lit.value, s) ? { status: "warning", msg: `Het antwoord klopt, maar schrijf eerst de vergelijking op: ${P.eqHtml}. Los die daarna op.` } : { status: "warning", msg: `Schrijf eerst de vergelijking op: ${P.eqHtml}` };
                    if (near(lit.value, s)) return { status: "step", valueFound: true, note: `${xv} = ${fmt(s)}`, msg: C ? `Goed! Bij ${xv} = ${fmt(s)} zijn ze ${C.even}. ${C.pickQ(s)} Typ A of B.` : `Goed, ${xv} = ${fmt(s)}. Bereken nu de y-coördinaat: vul ${xv} = ${fmt(s)} in een van de formules in: y = …` };
                    if (near(lit.value, -s, 1e-6)) return { status: "error", msg: "Let op het minteken. Controleer de laatste stap van de balansmethode." };
                    return { status: "error", msg: `${xv} = ${fmt(lit.value)} klopt niet. Vul het in beide formules in: dan komt er niet hetzelfde uit.` };
                }
                if (!vs.has(xv)) return { status: "warning", msg: `In je vergelijking staat de letter ${xv} niet.` };
                let sol;
                try { sol = solveLinEq(Lt, Rt, xv); } catch (e) { return { status: "error", msg: e.message }; }
                if (sol === null) return { status: "error", msg: `Dit is geen vergelijking die ik kan oplossen. Stel de formules gelijk: ${P.eqHtml}` };
                if (!near(sol, s, 1e-7)) {
                    if (!hasEq) return { status: "error", msg: `Deze vergelijking past niet bij de vraag. Stel de twee formules aan elkaar gelijk: ${P.eqHtml}` };
                    if (near(sol, -s, 1e-7)) return { status: "error", msg: "Let op het minteken. Wat je aan de ene kant doet, doe je ook aan de andere kant." };
                    return { status: "error", msg: `Deze stap klopt niet: de vergelijking heeft nu een andere oplossing. Haal eerst de ${xv}'en naar één kant en doe aan beide kanten precies hetzelfde.` };
                }
                if (!hasEq) return { status: "step", note: "vergelijking", msg: `Goed! Los de vergelijking op met de balansmethode (of zoek het snijpunt op de NumWorks) en schrijf op: ${xv} = …` };
                return { status: "step", msg: `Goede stap! Ga door tot er staat: ${xv} = …` };
            }

            // ---------- Animatiescherm ----------
            function chip14(ctx, html, type, badge, anim) { return ctx.chipBox([{ html: `<span>${html}</span>`, type }], { badge, animCls: anim || "anim-enter" }); }
            function tableEl14(html) { const d = document.createElement("div"); d.className = "anim-enter math-font"; d.innerHTML = html; return d; }
            function graph14(P) {
                const C = P.ctx14;
                if (P.type === "check") {
                    const lo = Math.min(0, ...P.xs), hi = Math.max(...P.xs) * 1.1 + (Math.max(...P.xs) <= 0 ? 1 : 0);
                    return linGraph(win14(lo, hi, P.ys.concat(P.linear ? [P.b] : []), undefined, C));
                }
                if (P.type === "model") {
                    const xlo = C && C.xmin !== undefined ? C.xmin : Math.min(0, P.x1, P.x0), xhi = Math.max(P.x2, P.x0) * 1.12 + (Math.max(P.x2, P.x0) <= 0 ? 1 : 0);
                    const ys = [P.y1, P.y2, P.target, P.a * xlo + P.b, P.a * xhi + P.b];
                    return linGraph(win14(xlo, xhi, ys, C && C.ymin !== undefined ? C.ymin : undefined, C));
                }
                if (P.type === "dom") {
                    const xhi = P.solution * 1.3;
                    return linGraph(win14(0, xhi, [P.b, P.lim, P.a * xhi + P.b].filter(y => y >= 0).concat([0]), 0, C));
                }
                const xlo = C ? 0 : P.solution - 4, xhi = C ? P.solution * 1.7 : P.solution + 4;
                const ys = [P.a1 * xlo + P.b1, P.a1 * xhi + P.b1, P.a2 * xlo + P.b2, P.a2 * xhi + P.b2, P.ys];
                return linGraph(win14(xlo, xhi, C ? ys.filter(y => y >= 0) : ys, C ? 0 : undefined, C));
            }
            function render14Prev(P, k, ctx) {
                let html = P.label;
                if (k > 0) {
                    if (P.type === "check") html = k === 1 ? `Δ${vHtml(P.xv)} en Δ${vHtml(P.yv)}` : P.verdict;
                    else if (P.type === "model") html = k === 1 ? `a = ${numHtml(P.a)}` : P.formulaHtml;
                    else if (P.type === "dom") html = k === 1 ? P.eqHtml : `${vHtml(P.xv)} = ${fmt(P.solution)}`;
                    else html = k === 1 ? P.eqHtml : `${vHtml(P.xv)} = ${fmt(P.solution)}`;
                }
                ctx.row.appendChild(chip14(ctx, html, k === 0 ? "group" : "var1", null, "none"));
            }
            function render14Step(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const C = P.ctx14, T = P.type;
                const ping = i => { if (!ctx.silent) ctx.Sound.ping(i); };
                // ----- Lineair of niet -----
                if (T === "check") {
                    if (k === 0) { col.appendChild(tableEl14(P.tableHtml)); col.appendChild(chipsRow(ctx, [chip14(ctx, "Is het verband lineair?", "group", "gevraagd")])); return; }
                    if (k === 1) {
                        col.appendChild(tableEl14(P.tableHtml));
                        ctx.schedule(() => { ping(1); col.appendChild(tableEl14(ivTableHtml(P, 0, false))); }, 500);
                        ctx.schedule(() => col.appendChild(chip14(ctx, `De stappen in ${vHtml(P.xv)} zijn niet gelijk: vergelijk Δ${vHtml(P.yv)} / Δ${vHtml(P.xv)}.`, "one")), 1300);
                        return;
                    }
                    if (k === 2) {
                        const wrap = document.createElement("div"); col.appendChild(wrap);
                        const draw = n => { wrap.innerHTML = ""; wrap.appendChild(tableEl14(ivTableHtml(P, n, true))); };
                        draw(0);
                        P.rcs.forEach((r, i) => ctx.schedule(() => { ping(i + 1); draw(i + 1); }, 500 + i * 600));
                        ctx.schedule(() => col.appendChild(chip14(ctx, P.verdict, "one", P.linear ? "lineair" : "niet lineair", "anim-flip")), 700 + P.rcs.length * 600);
                        return;
                    }
                    const g = graph14(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                    P.xs.forEach((x, i) => ctx.schedule(() => { ping(i + 1); g.dot(x, P.ys[i], { fill: "#f59e0b" }); if (i > 0) g.seg(P.xs[i - 1], P.ys[i - 1], x, P.ys[i], { stroke: P.linear ? "#2563eb" : (near(P.rcs[i - 1], P.rcs[0]) ? "#2563eb" : "#dc2626"), "stroke-width": 2.4 }); }, 300 + i * 350));
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip14(ctx, P.linear ? P.formulaHtml : "Geen rechte lijn: niet lineair.", "var1", P.linear ? "formule" : "conclusie")); }, 500 + P.xs.length * 350);
                    return;
                }
                // ----- Model opstellen -----
                if (T === "model") {
                    if (k === 0) {
                        col.appendChild(chipsRow(ctx, [chip14(ctx, ptHtml(P.x1, P.y1), "num", "meting 1"), chip14(ctx, ptHtml(P.x2, P.y2), "num", "meting 2")]));
                        col.appendChild(chipsRow(ctx, [chip14(ctx, P.label, "group", "gevraagd")]));
                        return;
                    }
                    const g = graph14(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                    g.dot(P.x1, P.y1); g.dot(P.x2, P.y2);
                    if (k === 1) {
                        ctx.schedule(() => { ping(1); g.seg(P.x1, P.y1, P.x2, P.y1, { stroke: "#64748b", "stroke-dasharray": "3 2" }); }, 400);
                        ctx.schedule(() => { ping(2); g.seg(P.x2, P.y1, P.x2, P.y2, { stroke: "#f59e0b", "stroke-width": 2.6 }); }, 1000);
                        ctx.schedule(() => col.appendChild(chipsRow(ctx, [chip14(ctx, P.rcCalcHtml, "var2", "toename per 1", "anim-flip")])), 1600);
                        return;
                    }
                    const xlo = C && C.xmin !== undefined ? C.xmin : 0;
                    ctx.schedule(() => { ping(2); g.line(P.a, P.b, {}, xlo); }, 300);
                    if (k === 2) {
                        ctx.schedule(() => col.appendChild(chip14(ctx, P.bCalcHtml, "var2", "punt invullen", "anim-flip")), 900);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip14(ctx, P.formulaHtml, "var1", "model")); }, 1600);
                        return;
                    }
                    ctx.schedule(() => {
                        ping(3);
                        g.seg(P.x0, C && C.ymin !== undefined ? C.ymin : 0, P.x0, P.target, { stroke: "#94a3b8", "stroke-dasharray": "3 2" });
                        g.dot(P.x0, P.target, { r: 5, fill: "#f59e0b" });
                        g.text(P.x0, P.target, ` (${fmt(P.x0)}; ${fmt(P.target)})`, { dx: 6, dy: -6 });
                    }, 800);
                    ctx.schedule(() => col.appendChild(chip14(ctx, P.substHtml, "var2", "invullen")), 1400);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); if (C) col.appendChild(chip14(ctx, C.ans(P.x0, P.target), "var1", "antwoord")); }, 2000);
                    return;
                }
                // ----- Geldigheid -----
                if (T === "dom") {
                    if (k === 0) {
                        col.appendChild(chipsRow(ctx, [chip14(ctx, P.formulaHtml, "var1", "model"), chip14(ctx, `grens: ${vHtml(P.yv)} = ${fmt(P.lim)}`, "num", C.key === "bad" ? "vol" : "leeg")]));
                        col.appendChild(chipsRow(ctx, [chip14(ctx, P.label, "group", "gevraagd")]));
                        return;
                    }
                    if (k === 1) {
                        col.appendChild(chipsRow(ctx, [chip14(ctx, P.formulaHtml, "var1", "model"), chip14(ctx, `${vHtml(P.yv)} = ${fmt(P.lim)}`, "num", "invullen")]));
                        ctx.schedule(() => { ping(2); col.appendChild(chip14(ctx, P.eqHtml, "var2", "vergelijking", "anim-flip")); }, 700);
                        return;
                    }
                    if (k === 2) {
                        P.balRows.forEach((r, i) => ctx.schedule(() => { ping(i + 1); col.appendChild(chipsRow(ctx, (r.op ? [chip14(ctx, r.op, "one", "beide kanten")] : []).concat([chip14(ctx, `${r.l} = ${r.r}`, i === P.balRows.length - 1 ? "var1" : "var2", null, "anim-flip")]))); }, 300 + i * 800));
                        return;
                    }
                    const g = graph14(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                    ctx.schedule(() => { ping(1); g.seg(0, P.b, P.solution, P.lim, { stroke: "#2563eb", "stroke-width": 2.6 }); }, 300);
                    ctx.schedule(() => { const xe = P.solution * 1.25, ye = P.a * xe + P.b; g.seg(P.solution, P.lim, xe, Math.max(ye, 0), { stroke: "#94a3b8", "stroke-dasharray": "5 4", "stroke-width": 2 }); g.dot(P.solution, P.lim, { r: 5, fill: "#f59e0b" }); }, 900);
                    ctx.schedule(() => { ping(3); g.seg(0, 0, P.solution, 0, { stroke: "#10b981", "stroke-width": 7, opacity: 0.55, "stroke-linecap": "round" }); }, 1500);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip14(ctx, P.domHtml, "var1", "geldig domein")); }, 2100);
                    return;
                }
                // ----- Twee modellen -----
                const nm = C ? ["A", "B"] : ["k", "m"];
                if (k === 0) {
                    col.appendChild(chipsRow(ctx, [chip14(ctx, P.fA, "var1", nm[0]), chip14(ctx, P.fB, "var2", nm[1])]));
                    col.appendChild(chipsRow(ctx, [chip14(ctx, P.label, "group", "gevraagd")]));
                    return;
                }
                if (k === 1) {
                    col.appendChild(chipsRow(ctx, [chip14(ctx, P.fA, "var1", nm[0]), chip14(ctx, P.fB, "var2", nm[1])]));
                    ctx.schedule(() => { ping(2); col.appendChild(chip14(ctx, P.eqHtml, "group", "gelijkstellen", "anim-flip")); }, 700);
                    return;
                }
                if (k === 2) {
                    const nw = nwGrapher(P.nwFuncs, P.nwWin);
                    nw.showList(0);
                    col.appendChild(nw.el);
                    ctx.schedule(() => { nw.showList(1); if (!ctx.silent) ctx.Sound.step(); }, 600);
                    if (ctx.hideCalc) { ctx.schedule(() => col.appendChild(chip14(ctx, "Grafiek → Berekenen → Snijpunt", "one", "verder op je eigen NumWorks")), 1300); return; }
                    ctx.schedule(() => { nw.showGraph(); if (!ctx.silent) ctx.Sound.step(); }, 1300);
                    ctx.schedule(() => nw.graph.menu(["Snijpunt", "Minimum", "Maximum", "Nulpunten"], 0), 2000);
                    ctx.schedule(() => { nw.graph.menu([]); nw.graph.point(P.solution, P.ys, fmtPt(P.solution), fmtPt(P.ys)); ping(4); }, 2700);
                    ctx.schedule(() => col.appendChild(chip14(ctx, `${vHtml(P.xv)} = ${fmt(P.solution)}`, "group", "snijpunt: x-coördinaat")), 3200);
                    return;
                }
                const g = graph14(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                const from = C ? 0 : undefined;
                const xl = C ? P.solution * 1.55 : P.solution + 3.4;
                ctx.schedule(() => { ping(1); g.line(P.a1, P.b1, { stroke: "#2563eb" }, from); g.text(xl, P.a1 * xl + P.b1, nm[0], { dx: 4, dy: -4, fill: "#2563eb" }); }, 300);
                ctx.schedule(() => { ping(2); g.line(P.a2, P.b2, { stroke: "#9333ea" }, from); g.text(xl, P.a2 * xl + P.b2, nm[1], { dx: 4, dy: -4, fill: "#9333ea" }); }, 800);
                ctx.schedule(() => { ping(3); g.dot(P.solution, P.ys, { r: 5, fill: "#f59e0b" }); g.text(P.solution, P.ys, ` ${ptHtml(P.solution, P.ys)}`, { dx: 6, dy: 14 }); }, 1400);
                ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip14(ctx, P.conclHtml, "var1", C ? "conclusie" : "snijpunt")); }, 2000);
            }

            const lvl14 = q => {
                if (q.solved) return 3;
                const P = q.problem;
                if (P.type === "check") {
                    const d = ivDone(P, q), vals = d.map(i => P.rcs[i]);
                    if (d.length === P.rcs.length || vals.some(v => !near(v, vals[0], 1e-9))) return 2;
                    return d.length ? 1 : 0;
                }
                if (P.type === "model") { const k = q.steps.map(st => lineKind(st.latex, P)); return k.includes("formula") ? 2 : (k.includes("rc") || k.includes("formb")) ? 1 : 0; }
                if (P.type === "dom") return q.valueFound ? 2 : q.steps.length ? 1 : 0;
                return q.steps.some(st => st.note === "vergelijking") ? 2 : 0;
            };
            const APP = {
                categories: [
                    { name: "Lineair of niet?", icon: "📈", cls: "bg-slate-50 border-slate-200" },
                    { name: "Model opstellen", icon: "🛠️", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Geldigheid", icon: "🚧", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Twee modellen", icon: "⚖️", cls: "bg-indigo-50/50 border-indigo-200" }
                ],
                generate: generate14,
                parseCustom: () => null,
                customError: "In 1.4 kun je (nog) geen eigen opgave invoeren. Kies een voorbeeld of een willekeurige opgave.",
                renderStep: render14Step,
                renderPrev: render14Prev,
                autoplayExtra: (P, k) => k === 0 ? 300 : P.type === "check" && k === 2 ? 2800 : P.type === "cmp" && k === 2 ? 2400 : P.type === "dom" && k === 2 ? P.balRows.length * 800 : 1800,
                checkStep: (raw, P, q) => P.type === "check" ? checkLinTable(raw, P, q) : P.type === "model" ? checkModel(raw, P, q) : P.type === "dom" ? checkDom(raw, P, q) : checkCmp(raw, P, q),
                maxUnlocked: (P, q) => lvl14(q),
                animPos: q => lvl14(q),
                stepLabels: P => P.type === "check" ? ["Opgave", "Δx en Δy", "Δy / Δx", "Conclusie"]
                    : P.type === "model" ? ["Opgave", "Richtingscoëfficiënt", "Formule", "Antwoord"]
                    : P.type === "dom" ? ["Opgave", "Vergelijking", "Oplossing", "Geldig domein"]
                    : ["Opgave", "Vergelijking", "NumWorks: snijpunt", P.ctx14 ? "Conclusie" : "Snijpunt"],
                lockHint: (P, q, k) => P.type === "check" ? (k === 1 ? "Reken eerst zelf Δy / Δx uit voor het eerste stuk van de tabel." : k === 2 ? "Reken eerst zelf alle stukken uit (of tot je een verschil ziet)." : "Trek eerst zelf je conclusie.")
                    : P.type === "model" ? (k === 1 ? "Bereken eerst zelf de richtingscoëfficiënt: a = Δy / Δx." : k === 2 ? "Stel eerst zelf de formule op." : "Beantwoord eerst zelf de vraag.")
                    : P.type === "dom" ? (k === 1 ? "Schrijf eerst zelf de vergelijking op." : k === 2 ? "Los de vergelijking eerst zelf op." : "Schrijf eerst zelf het domein op.")
                    : (k <= 2 ? "Schrijf eerst zelf de vergelijking op: stel de formules aan elkaar gelijk." : "Maak de opgave eerst zelf af."),
                emptyMsg: "Schrijf je stap op, bijvoorbeeld a = (31 − 25) / (4 − 2) = 3.",
                solvedSuffix: "Dit is het juiste antwoord."
            };
            APP.EXAMPLES = [
                buildP14("Lineair of niet?", { xs: [1, 2, 4, 7], ys: [5, 8, 14, 23] }),
                buildP14("Lineair of niet?", { xs: [0, 1, 3, 4], ys: [3, 5, 9, 12] }),
                buildP14("Lineair of niet?", { ctx: CTX14C[1], xs: [0, 2, 5, 6], ys: [20, 44, 80, 92] }),
                buildP14("Lineair of niet?", { ctx: CTX14C[2], xs: [1, 3, 5, 6], ys: [35, 65, 95, 110] }),
                buildP14("Lineair of niet?", { ctx: CTX14C[0], xs: [0, 2, 3, 6], ys: [6, 10, 12, 21] }),
                buildP14("Model opstellen", { a: 2, b: -1, x1: 1, x2: 4, x0: 7 }),
                buildP14("Model opstellen", { ctx: CTX14M[0], a: 12, b: 18, x1: 2, x2: 5, x0: 6 }),
                buildP14("Model opstellen", { ctx: CTX14M[1], a: -0.06, b: 50, x1: 150, x2: 400, x0: 600 }),
                buildP14("Model opstellen", { ctx: CTX14M[3], a: 1.5, b: 2, x1: 24, x2: 26, x0: 27 }),
                buildP14("Geldigheid", { ctx: CTX14D[0], a: -40, b: 1200, lim: 0 }),
                buildP14("Geldigheid", { ctx: CTX14D[1], a: 12, b: 30, lim: 150 }),
                buildP14("Geldigheid", { ctx: CTX14D[2], a: -8, b: 100, lim: 0 }),
                buildP14("Twee modellen", { a1: 2, b1: 3, a2: -1, b2: 12 }),
                buildP14("Twee modellen", { ctx: CTX14V[0], a1: 0.1, b1: 15, a2: 0.25, b2: 6 }),
                buildP14("Twee modellen", { ctx: CTX14V[3], a1: -2, b1: 30, a2: -1.2, b2: 24 })
            ];
