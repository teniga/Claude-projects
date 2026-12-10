            /* =================================================================
               6. OPGAVEN 1.1 — LINEAIRE FORMULES
                  Formule opstellen (beschrijving/verhaal, tabel, grafiek),
                  formule gebruiken (invullen) en vergelijking oplossen
               ================================================================= */
            const CTX11 = [
                { key: "taxi", icon: "🚕", yv: "K", xv: "a", money: true, xMax: 20, steps: [1, 2, 5],
                  desc: "K is de kosten in euro en a is het aantal kilometer",
                  yHead: "K (euro)", xHead: "a (km)", xUnit1: "kilometer",
                  pick: () => ({ b: randChoice([3, 3.5, 4, 4.5, 5]), a: randChoice([1.8, 2, 2.2, 2.4, 2.5]) }),
                  intro: (a, b) => `Een taxibedrijf rekent een vast bedrag van €${fmtMoney(b)} en daarna €${fmtMoney(a)} per kilometer.`,
                  rcWord: a => `per kilometer komt er €${fmtMoney(a)} bij`, bWord: "het vaste bedrag",
                  dataIntro: "de kosten K (in euro) van een taxirit van a kilometer",
                  x0: [4, 25], substQ: x => `Bereken de kosten van een rit van ${x} kilometer.`, substAns: y => `Een rit van die lengte kost €${fmtMoney(y)}.`,
                  solveQ: y => `Een rit kost €${fmtMoney(y)}. Hoeveel kilometer was de rit?`, solveAns: x => `De rit was ${fmt(x)} kilometer.` },
                { key: "kaars", icon: "🕯️", yv: "L", xv: "t", money: false, steps: [1, 2],
                  desc: "L is de lengte in cm en t is de tijd in uren",
                  yHead: "L (cm)", xHead: "t (uur)", xUnit1: "uur",
                  pick: () => ({ b: randChoice([18, 20, 24, 25, 30]), a: -randChoice([1.5, 2, 2.5, 3]) }),
                  intro: (a, b) => `Een kaars is ${fmt(b)} cm lang. Als de kaars brandt, wordt hij elk uur ${fmt(-a)} cm korter.`,
                  rcWord: a => `elk uur wordt de kaars ${fmt(-a)} cm korter`, bWord: "de lengte bij het begin",
                  dataIntro: "de lengte L (in cm) van een brandende kaars na t uur",
                  substQ: x => `Hoe lang is de kaars na ${x} uur?`, substAns: y => `Na die tijd is de kaars ${fmt(y)} cm lang.`,
                  solveQ: y => `Na hoeveel uur is de kaars nog ${fmt(y)} cm lang?`, solveAns: x => `Na ${fmt(x)} uur is de kaars zo lang.` },
                { key: "fiets", icon: "🚲", yv: "K", xv: "d", money: true, xMax: 14, steps: [1, 2],
                  desc: "K is de kosten in euro en d is het aantal dagen",
                  yHead: "K (euro)", xHead: "d (dagen)", xUnit1: "dag",
                  pick: () => ({ b: randChoice([5, 7.5, 10, 12.5, 15]), a: randChoice([6, 7.5, 8, 9, 12]) }),
                  intro: (a, b) => `Bij een fietsverhuur betaal je €${fmtMoney(b)} reserveringskosten en €${fmtMoney(a)} per dag.`,
                  rcWord: a => `per dag komt er €${fmtMoney(a)} bij`, bWord: "de reserveringskosten",
                  dataIntro: "de kosten K (in euro) als je een fiets d dagen huurt",
                  x0: [2, 14], substQ: x => `Wat kost het om een fiets ${x} dagen te huren?`, substAns: y => `Dat kost €${fmtMoney(y)}.`,
                  solveQ: y => `Iemand betaalt €${fmtMoney(y)}. Hoeveel dagen heeft die persoon de fiets gehuurd?`, solveAns: x => `De fiets is ${fmt(x)} dagen gehuurd.` },
                { key: "bad", icon: "🛁", yv: "V", xv: "t", money: false, xMax: 15, steps: [1, 2, 5],
                  desc: "V is het aantal liter water en t is de tijd in minuten",
                  yHead: "V (liter)", xHead: "t (min)", xUnit1: "minuut",
                  pick: () => ({ b: randChoice([20, 30, 40, 50]), a: randChoice([8, 10, 12, 15]) }),
                  intro: (a, b) => `In een bad zit ${fmt(b)} liter water. De kraan staat open: per minuut komt er ${fmt(a)} liter water bij.`,
                  rcWord: a => `per minuut komt er ${fmt(a)} liter bij`, bWord: "de hoeveelheid water bij het begin",
                  dataIntro: "de hoeveelheid water V (in liter) in een bad na t minuten",
                  x0: [2, 15], substQ: x => `Hoeveel liter water zit er na ${x} minuten in het bad?`, substAns: y => `Er zit dan ${fmt(y)} liter water in het bad.`,
                  solveQ: y => `Na hoeveel minuten zit er ${fmt(y)} liter water in het bad?`, solveAns: x => `Na ${fmt(x)} minuten.` },
                { key: "ton", icon: "🛢️", yv: "V", xv: "t", money: false, steps: [5, 10],
                  desc: "V is het aantal liter water en t is de tijd in minuten",
                  yHead: "V (liter)", xHead: "t (min)", xUnit1: "minuut",
                  pick: () => ({ b: randChoice([120, 150, 160, 180, 200]), a: -randChoice([4, 5, 6, 8]) }),
                  intro: (a, b) => `Een regenton bevat ${fmt(b)} liter water. Via een kraantje loopt er per minuut ${fmt(-a)} liter water uit.`,
                  rcWord: a => `per minuut loopt er ${fmt(-a)} liter uit`, bWord: "de hoeveelheid water bij het begin",
                  dataIntro: "de hoeveelheid water V (in liter) in een regenton na t minuten",
                  substQ: x => `Hoeveel liter water zit er na ${x} minuten nog in de ton?`, substAns: y => `Er zit dan nog ${fmt(y)} liter in de ton.`,
                  solveQ: y => `Na hoeveel minuten zit er nog ${fmt(y)} liter water in de ton?`, solveAns: x => `Na ${fmt(x)} minuten.` },
                { key: "plant", icon: "🌻", yv: "h", xv: "w", money: false, xMax: 12, steps: [1, 2, 4],
                  desc: "h is de hoogte in cm en w is het aantal weken",
                  yHead: "h (cm)", xHead: "w (weken)", xUnit1: "week",
                  pick: () => ({ b: randChoice([10, 12, 15, 20, 25]), a: randChoice([1.5, 2, 2.5, 3, 3.5]) }),
                  intro: (a, b) => `Een zonnebloem is ${fmt(b)} cm hoog. Hij groeit elke week ${fmt(a)} cm.`,
                  rcWord: a => `elke week komt er ${fmt(a)} cm bij`, bWord: "de hoogte bij het begin",
                  dataIntro: "de hoogte h (in cm) van een zonnebloem na w weken",
                  x0: [2, 12], substQ: x => `Hoe hoog is de zonnebloem na ${x} weken?`, substAns: y => `De zonnebloem is dan ${fmt(y)} cm hoog.`,
                  solveQ: y => `Na hoeveel weken is de zonnebloem ${fmt(y)} cm hoog?`, solveAns: x => `Na ${fmt(x)} weken.` },
                { key: "spaar", icon: "🐷", yv: "S", xv: "w", money: true, xMax: 20, steps: [1, 2, 5],
                  desc: "S is het spaarbedrag in euro en w is het aantal weken",
                  yHead: "S (euro)", xHead: "w (weken)", xUnit1: "week",
                  pick: () => ({ b: randChoice([25, 40, 50, 60, 75]), a: randChoice([5, 7.5, 10, 12.5, 15]) }),
                  intro: (a, b) => `Noor heeft €${fmtMoney(b)} gespaard. Elke week zet ze er €${fmtMoney(a)} bij.`,
                  rcWord: a => `elke week komt er €${fmtMoney(a)} bij`, bWord: "het bedrag dat ze al had",
                  dataIntro: "het spaarbedrag S (in euro) van Noor na w weken",
                  x0: [3, 20], substQ: x => `Hoeveel geld heeft Noor na ${x} weken?`, substAns: y => `Noor heeft dan €${fmtMoney(y)}.`,
                  solveQ: y => `Na hoeveel weken heeft Noor €${fmtMoney(y)}?`, solveAns: x => `Na ${fmt(x)} weken.` },
                { key: "zweef", icon: "🛩️", yv: "H", xv: "t", money: false, steps: [1, 2],
                  desc: "H is de hoogte in meter en t is de tijd in minuten",
                  yHead: "H (meter)", xHead: "t (min)", xUnit1: "minuut",
                  pick: () => ({ b: randChoice([1200, 1500, 1800, 2000, 2400]), a: -randChoice([100, 150, 200, 250]) }),
                  intro: (a, b) => `Een zweefvliegtuig vliegt op ${fmt(b)} meter hoogte en daalt elke minuut ${fmt(-a)} meter.`,
                  rcWord: a => `elke minuut gaat er ${fmt(-a)} meter af`, bWord: "de hoogte bij het begin",
                  dataIntro: "de hoogte H (in meter) van een zweefvliegtuig na t minuten",
                  substQ: x => `Hoe hoog vliegt het vliegtuig na ${x} minuten?`, substAns: y => `Het vliegtuig vliegt dan op ${fmt(y)} meter.`,
                  solveQ: y => `Na hoeveel minuten vliegt het vliegtuig op ${fmt(y)} meter?`, solveAns: x => `Na ${fmt(x)} minuten.` }
            ];
            const CAT11 = ["Formule opstellen", "Formule bij een tabel", "Formule bij een grafiek", "Formule gebruiken", "Vergelijking oplossen"];
            const TYPE11 = { "Formule opstellen": "form", "Formule bij een tabel": "table", "Formule bij een grafiek": "graph", "Formule gebruiken": "subst", "Vergelijking oplossen": "solve" };
            // Grootste x waarbij de grootheid nog zinvol is (bij afnemen: niet onder 0)
            const ctxXMax = (C, a, b) => a < 0 ? Math.floor(-b / a) : (C ? C.xMax : 10);

            function buildP11(category, spec) {
                const type = TYPE11[category];
                const C = spec.ctx || null;
                const a = spec.a, b = spec.b;
                const yv = C ? C.yv : (spec.yv || "y"), xv = C ? C.xv : (spec.xv || "x");
                const P = { category, type, a, b, yv, xv, story: C, ctx11: C, money: Boolean(C && C.money), step: spec.step || 1, xUnit1: C ? C.xUnit1 : "" };
                const formula = linHtml(a, b, yv, xv);
                const formulaBa = linHtml(a, b, yv, xv, "ba");
                P.formulaHtml = formula;
                const soft = t => `<span style="color:var(--text-soft)">${t}</span>`;
                const yMax = ctxXMax(C, a, b);

                if (type === "form" || type === "table" || type === "graph") {
                    P.paramSpec = linParamSpec(P);
                    P.bHint = C ? `Het startgetal is ${C.bWord}: de waarde van ${yv} als ${xv} = 0.` : `Het startgetal is de waarde van ${yv} als ${xv} = 0 (waar de grafiek de verticale as snijdt).`;
                    P.aHint = C ? `De rc is de verandering van ${yv} per 1 ${C.xUnit1}.` : `De rc is hoeveel ${yv} verandert als ${xv} met 1 toeneemt.`;
                    let question, given = [];
                    if (type === "form") {
                        if (C) {
                            question = `${C.intro(a, b)} ${C.desc}. <strong>Stel een formule op voor ${yv}.</strong>`;
                            given = [[`${C.money ? "€" + fmtMoney(b) : fmt(b)}`, "num", C.bWord], [`${C.money ? "€" + fmtMoney(Math.abs(a)) : fmt(Math.abs(a))} per ${C.xUnit1}`, "var2", a < 0 ? "eraf" : "erbij"]];
                        } else if (spec.variant === "frac") {
                            const f = toFrac(a);
                            question = `De grafiek van een lineaire formule snijdt de verticale as in het punt (0, ${fmt(b)}). Als ${xv} met ${f[1]} toeneemt, ${a > 0 ? "neemt " + yv + " toe" : "neemt " + yv + " af"} met ${Math.abs(f[0])}. <strong>Stel de formule op.</strong>`;
                            P.step = f[1];
                            given = [[`(0, ${fmt(b)})`, "num", "snijpunt verticale as"], [`${xv} + ${f[1]} → ${yv} ${a > 0 ? "+" : "−"} ${Math.abs(f[0])}`, "var2", "verandering"]];
                        } else if (spec.variant === "stap") {
                            question = `Bij een lineaire formule hoort bij ${xv} = 0 de waarde ${yv} = ${fmt(b)}. Elke keer dat ${xv} met 1 toeneemt, gaat ${yv} ${fmt(Math.abs(a))} ${a > 0 ? "omhoog" : "omlaag"}. <strong>Stel de formule op.</strong>`;
                            given = [[`${xv} = 0 → ${yv} = ${fmt(b)}`, "num", "begin"], [`per 1: ${a > 0 ? "+" : "−"}${fmt(Math.abs(a))}`, "var2", "verandering"]];
                        } else {
                            question = `De grafiek van een lineaire formule snijdt de verticale as in het punt (0, ${fmt(b)}). Als ${xv} met 1 toeneemt, ${a > 0 ? "neemt " + yv + " toe" : "neemt " + yv + " af"} met ${fmt(Math.abs(a))}. <strong>Stel de formule op.</strong>`;
                            given = [[`(0, ${fmt(b)})`, "num", "snijpunt verticale as"], [`${xv} + 1 → ${yv} ${a > 0 ? "+" : "−"} ${fmt(Math.abs(a))}`, "var2", "verandering"]];
                        }
                        P.storyHtml = question;
                    } else if (type === "table") {
                        const s = spec.tstep;
                        P.step = s;
                        const xs = [0, s, 2 * s, 3 * s, 4 * s];
                        const ys = xs.map(x => +(a * x + b).toFixed(6));
                        P.tableXs = xs; P.tableYs = ys;
                        P.tableHtml = valueTableHtml(xv, yv, xs, ys, C ? { xHead: C.xHead, yHead: C.yHead, money: C.money } : null);
                        question = C ? `In de tabel staat ${C.dataIntro}. Het verband is lineair. ${C.desc}.` : "In de tabel staat een lineair verband tussen x en y.";
                        P.storyHtml = `${question}${P.tableHtml}<strong>Stel een formule op voor ${yv}.</strong>`;
                    } else {
                        const g = spec.graph;
                        P.step = g.x1;
                        P.dyDx = true;
                        P.graphOpt = g.opt; P.graphPts = [[0, b], [g.x1, a * g.x1 + b]];
                        const gh = graphHtml(g.opt, gr => { gr.line(a, b, {}, C ? 0 : undefined); P.graphPts.forEach(p => gr.dot(p[0], p[1])); });
                        question = C ? `In de grafiek zie je ${C.dataIntro}. ${C.desc}. De stippen liggen op roosterpunten.` : "Hieronder zie je de grafiek van een lineaire formule. De stippen liggen op roosterpunten.";
                        P.storyHtml = `${question}${gh}<strong>Stel een formule op voor ${yv}.</strong>`;
                        P.aHint = `Neem twee roosterpunten: rc = Δ${yv} / Δ${xv} (hoeveel omhoog of omlaag, gedeeld door hoeveel naar rechts).`;
                        P.bHint = `Het startgetal lees je af waar de grafiek de verticale as snijdt (${xv} = 0).`;
                    }
                    P.label = `${vHtml(yv)} = … · ${vHtml(xv)} + …`;
                    P.equationLatex = `\\text{${C ? C.icon + " " : ""}${yv} = ?}`;
                    P.btnHtml = C ? `${C.icon} ${type === "form" ? "verhaal" : type === "table" ? "tabel" : "grafiek"}: ${vHtml(yv)} = …` : (type === "form" ? `(0, ${fmt(b)}) en rc ${numText(a)}` : type === "table" ? `tabel met stap ${P.step}` : `grafiek door (0, ${fmt(b)})`);
                    P.given = given;
                    const rcCalc = type === "table" ? `rc = ${fmt(a * P.step)} / ${fmt(P.step)} = ${numHtml(a)}`
                        : type === "graph" ? `rc = Δ${vHtml(yv)} / Δ${vHtml(xv)} = ${fmt(a * P.step)} / ${fmt(P.step)} = ${numHtml(a)}`
                        : (P.step !== 1 ? `rc = ${fmt(a * P.step)} / ${P.step} = ${numHtml(a)}` : `rc = ${numHtml(a)}`);
                    P.rcCalcHtml = rcCalc;
                    P.notebook = (type === "table" ? [P.tableHtml] : [])
                        .concat([`startgetal = ${numHtml(b)}${C ? soft(" (" + C.bWord + ")") : ""}`, `${rcCalc}${C ? soft(" (" + C.rcWord(a) + ")") : ""}`, `<strong>${formula}</strong>`]);
                    const formRule = `Lineaire formule: ${vHtml(yv)} = a · ${vHtml(xv)} + b, met a de richtingscoëfficiënt (rc) en b het startgetal.`;
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: P.storyHtml.replace(/<table[\s\S]*<\/table>|<div style="margin:6px[\s\S]*?<\/svg><\/div>/, " "), rule: formRule },
                        { title: "Stap 2: Startgetal en rc", body: `Startgetal: de waarde van ${vHtml(yv)} bij ${vHtml(xv)} = 0, dus ${numHtml(b)}. Richtingscoëfficiënt: ${rcCalc}.`, rule: type === "graph" ? "rc = Δy / Δx: hoeveel omhoog (of omlaag) als je 1 naar rechts gaat." : "De rc is de toename per 1. Neemt de grootheid af? Dan is de rc negatief." },
                        { title: "Stap 3: Formule", body: `Vul a = ${numHtml(a)} en b = ${numHtml(b)} in: ${formula}. Dit mag ook: ${formulaBa}.`, rule: formRule },
                        { title: "Stap 4: Grafiek", body: `De grafiek van ${formula} is een rechte lijn door (0, ${fmt(b)}) die per 1 naar rechts ${fmt(Math.abs(a))} ${a > 0 ? "stijgt" : "daalt"}. Op de NumWorks: Grafieken → f(x) = ${nwExpr(a, b)}.`, rule: "Controle: kijk in de tabel van de NumWorks of de waarden kloppen." }
                    ];
                    P.banners = [[], [`startgetal = ${numHtml(b)}`, rcCalc], [`${vHtml(yv)} = a · ${vHtml(xv)} + b`, `<strong>${formula}</strong>`], [`NumWorks: f(x) = ${nwExpr(a, b)}`, `<strong style="color:var(--emerald-dark)">${formula}</strong>`]];
                    return P;
                }

                if (type === "subst") {
                    const x0 = spec.x0;
                    const y = +(a * x0 + b).toFixed(6);
                    P.x0 = x0; P.target = y; P.decimals = C && C.money ? 2 : 6;
                    const qTxt = C ? `${C.desc}. Er geldt de formule ${formulaBa}. <strong>${C.substQ(x0)}</strong>` : `Gegeven is de formule ${formula}. <strong>Bereken y voor x = ${fmt(x0)}.</strong>`;
                    P.storyHtml = qTxt;
                    P.label = `${vHtml(yv)} = ? als ${vHtml(xv)} = ${fmt(x0)}`;
                    P.equationLatex = `\\text{${C ? C.icon + " " : ""}${yv} bij ${xv} = ${fmt(x0)}}`;
                    P.btnHtml = `${C ? C.icon + " " : ""}${formula}, ${vHtml(xv)} = ${fmt(x0)}`;
                    const x0h = x0 < 0 ? `(${fmt(x0)})` : fmt(x0);
                    const prod = +(a * x0).toFixed(6);
                    P.substHtml = `${vHtml(yv)} = ${near(a, 1) ? "" : numHtml(a) + " · "}${x0h}${near(b, 0) ? "" : (b < 0 ? " − " : " + ") + numHtml(Math.abs(b))}`;
                    P.midHtml = near(b, 0) || near(a, 1) ? "" : `${fmt(prod)}${b < 0 ? " − " : " + "}${numHtml(Math.abs(b))}`;
                    const yTxt = C && C.money ? fmtMoney(y) : fmt(y);
                    P.ansHtml = `${vHtml(yv)} = ${yTxt}`;
                    P.notebook = [`${P.substHtml}${P.midHtml ? " = " + P.midHtml : ""} = ${yTxt}`].concat(C ? [soft(C.substAns(y))] : []);
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: qTxt, rule: "Invullen: zet het getal op de plaats van de letter en reken uit." },
                        { title: "Stap 2: Invullen", body: `Vul ${vHtml(xv)} = ${fmt(x0)} in: ${P.substHtml}.`, rule: "Vermenigvuldigen gaat vóór optellen. Zet een negatief getal tussen haakjes." },
                        { title: "Stap 3: Uitrekenen", body: `${P.substHtml}${P.midHtml ? " = " + P.midHtml : ""} = ${yTxt}.`, rule: C && C.money ? "Geldbedragen schrijf je met 2 decimalen." : "Reken eerst de vermenigvuldiging uit, dan de optelling." },
                        { title: "Stap 4: Grafiek en NumWorks", body: `Het punt (${fmt(x0)}, ${fmt(y)}) ligt op de grafiek. Op de NumWorks: Grafieken → f(x) = ${nwExpr(a, b)} → Tabel → x = ${fmtPt(x0)}.`, rule: "Controle met de tabel van de NumWorks." }
                    ];
                    P.banners = [[], [P.substHtml], [`${P.substHtml}${P.midHtml ? " = " + P.midHtml : ""}`, `<strong>${P.ansHtml}</strong>`], [`NumWorks-tabel: x = ${fmtPt(x0)} → f(x) = ${fmtPt(y)}`, `<strong style="color:var(--emerald-dark)">${P.ansHtml}</strong>`]];
                    return P;
                }

                // ---------- Vergelijking oplossen ----------
                const s = spec.sol;
                const y0 = +(a * s + b).toFixed(6);
                P.solution = s; P.y0 = y0; P.decimals = null;
                const y0Txt = C && C.money ? fmtMoney(y0) : fmt(y0);
                const qTxt = C ? `${C.desc}. Er geldt de formule ${formulaBa}. <strong>${C.solveQ(y0)}</strong>` : `Gegeven is de formule ${formula}. <strong>Voor welke x is y = ${fmt(y0)}?</strong>`;
                P.storyHtml = qTxt;
                P.label = `${vHtml(xv)} = ? als ${vHtml(yv)} = ${y0Txt}`;
                P.equationLatex = `\\text{${C ? C.icon + " " : ""}${xv} bij ${yv} = ${y0Txt}}`;
                P.btnHtml = `${C ? C.icon + " " : ""}${formula} = ${y0Txt}`;
                P.eqHtml = `${linRhsHtml(a, b, xv)} = ${fmt(y0)}`;
                // balansmethode
                const rows = [{ l: linRhsHtml(a, b, xv), r: fmt(y0) }];
                if (!near(b, 0)) rows.push({ op: `${b > 0 ? "−" : "+"} ${numHtml(Math.abs(b))}`, l: termHtml(a, xv), r: fmt(y0 - b) });
                if (!near(a, 1)) rows.push({ op: `: ${a < 0 ? "(" + numHtml(a) + ")" : numHtml(a)}`, l: vHtml(xv), r: fmt(s) });
                P.balRows = rows;
                P.notebook = rows.map(r => `${r.l} = ${r.r}${r.op ? soft(" &nbsp; (" + r.op + " aan beide kanten)") : ""}`).concat(C ? [soft(C.solveAns(s))] : []);
                P.nwFuncs = [{ expr: nwExpr(a, b), a, b }, { expr: fmtPt(y0), a: 0, b: y0 }];
                P.nwWin = nwWindow([0, s, C ? Math.min(yMax, s * 1.5) : s + 2], [b, y0, C ? 0 : a * (s + 2) + b]);
                P.explanations = [
                    { title: "Stap 1: De opgave", body: qTxt, rule: `Gegeven ${vHtml(yv)}, gevraagd ${vHtml(xv)}: vul ${vHtml(yv)} in de formule in en los de vergelijking op.` },
                    { title: "Stap 2: Vergelijking", body: `Vul ${vHtml(yv)} = ${fmt(y0)} in: ${P.eqHtml}.`, rule: "Schrijf eerst de vergelijking op, zonder antwoord." },
                    { title: "Stap 3: NumWorks", body: `Grafieken-app: f(x) = ${nwExpr(a, b)} en g(x) = ${fmtPt(y0)}. Ga naar Grafiek → Berekenen → Snijpunt: x = ${fmtPt(s)}.`,
                      hiddenBody: `Grafieken-app: voer f(x) = ${nwExpr(a, b)} en g(x) = ${fmtPt(y0)} in. Ga naar Grafiek → Berekenen → Snijpunt en lees zelf x af. Of los de vergelijking op met de balansmethode.`,
                      rule: "Op de NumWorks gebruik je altijd x (en f(x)) in plaats van de letters uit de opgave." },
                    { title: "Stap 4: Balansmethode", body: rows.map(r => `${r.op ? "(" + r.op + ") → " : ""}${r.l} = ${r.r}`).join(" &nbsp; ") + ".", rule: "Balansmethode: doe aan beide kanten van het =-teken hetzelfde." }
                ];
                P.banners = [[], [`<strong>${P.eqHtml}</strong>`], [`f(x) = ${nwExpr(a, b)} &nbsp; g(x) = ${fmtPt(y0)}`, `Snijpunt: x = ${fmtPt(s)}, y = ${fmtPt(y0)}`], rows.map((r, i) => i === rows.length - 1 ? `<strong style="color:var(--emerald-dark)">${r.l} = ${r.r}</strong>` : `${r.l} = ${r.r}`)];
                P.bannersHidden = [null, null, [`f(x) = ${nwExpr(a, b)} &nbsp; g(x) = ${fmtPt(y0)}`, "Zoek zelf het snijpunt op je NumWorks, of gebruik de balansmethode."], null];
                return P;
            }

            // ---------- Generator ----------
            const KAAL_A = [-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3, 4];
            const FRAC_A = [[2, 3], [-2, 3], [3, 4], [-3, 4], [1, 3], [-1, 4], [5, 2], [-4, 3]];
            function graphSpec(a, b, C) {
                if (!C) {
                    const f = toFrac(a);
                    return { x1: f[1], opt: { xmin: -2, xmax: 8, ymin: -6, ymax: 8, xstep: 1, ystep: 2, gridX: 1, gridY: 1, W: 300, H: 260, xlab: "x", ylab: "y" } };
                }
                const xMax = ctxXMax(C, a, b);
                const w = autoWindow(a, b, 0, xMax);
                for (const div of [1, 2, 5]) {
                    const gy = w.ystep / div, gx = w.xstep;
                    if (!near(b / gy, Math.round(b / gy), 1e-9)) continue;
                    for (let k = 2; gx * k <= xMax; k++) {
                        const x1 = gx * k, dy = a * x1;
                        if (near(dy / gy, Math.round(dy / gy), 1e-9) && near(x1, Math.round(x1))) {
                            return { x1, opt: Object.assign({}, w, { gridX: gx, gridY: gy, W: 320, H: 230, xlab: C.xHead, ylab: C.yHead }) };
                        }
                    }
                }
                return null;
            }
            function generate11(categoryChoice, mode) {
                const cat = categoryChoice === "mixed" ? randChoice(CAT11) : categoryChoice;
                const type = TYPE11[cat];
                for (let tries = 0; tries < 80; tries++) {
                    const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                    const C = useStory ? randChoice(CTX11) : null;
                    let a, b, variant = "";
                    if (C) ({ a, b } = C.pick());
                    else {
                        b = randInt(-5, 8);
                        if (type === "form" && Math.random() < 0.35) { const f = randChoice(FRAC_A); a = f[0] / f[1]; variant = "frac"; }
                        else { a = randChoice(KAAL_A); variant = Math.random() < 0.5 ? "stap" : ""; }
                    }
                    if (type === "form") return buildP11(cat, { a, b, ctx: C, variant });
                    if (type === "table") {
                        const s = C ? randChoice(C.steps) : randChoice([1, 1, 2, 5]);
                        if (!C) { const dy = randChoice([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]); a = dy / s; if (!isTerminating(a)) continue; }
                        if (C && ctxXMax(C, a, b) < 4 * s) continue;
                        return buildP11(cat, { a, b, ctx: C, tstep: s });
                    }
                    if (type === "graph") {
                        if (!C) { const f = randChoice(FRAC_A.filter(fr => Math.abs(fr[0] / fr[1]) <= 2).concat([[1, 1], [2, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2], [3, 2], [-3, 2]])); a = f[0] / f[1]; b = randInt(-4, 5); }
                        const g = graphSpec(a, b, C);
                        if (!g) continue;
                        return buildP11(cat, { a, b, ctx: C, graph: g });
                    }
                    if (type === "subst") {
                        let x0;
                        if (C) { const hi = C.x0 ? C.x0[1] : ctxXMax(C, a, b) - 1; const lo = C.x0 ? C.x0[0] : 1; if (hi <= lo) continue; x0 = randInt(lo, hi); }
                        else x0 = randChoice([-4, -3, -2, -1, 2, 3, 4, 5, 6, 7, 8, 10]);
                        return buildP11(cat, { a, b, ctx: C, x0 });
                    }
                    // solve: nette oplossing
                    let sol;
                    if (C) { const hi = C.x0 ? C.x0[1] : ctxXMax(C, a, b) - 1; const lo = C.x0 ? C.x0[0] : 1; if (hi <= lo) continue; sol = randInt(lo, hi); }
                    else sol = randChoice([-4, -3, -2, -1, 2, 3, 4, 5, 6, 7, 8, 9]);
                    return buildP11(cat, { a, b, ctx: C, sol });
                }
                return buildP11("Formule opstellen", { a: 2, b: 3, ctx: null });
            }

            // ---------- Eigen opgave (verkenmodus): een lineaire formule ----------
            function parseCustom11(raw) {
                let parts;
                try { parts = parseChain(stripEnd(raw)); } catch (e) { return null; }
                if (parts.length !== 2 || parts[0].ast.op !== "var") return null;
                const vs = [...collectVars(parts[1].ast)];
                if (vs.length !== 1) return null;
                let lin;
                try { lin = linOf(parts[1].ast, vs[0]); } catch (e) { return null; }
                if (!lin || near(lin.a, 0)) return null;
                if (parts[0].ast.name === vs[0]) return null;
                return buildP11("Formule opstellen", { a: lin.a, b: lin.b, ctx: null, yv: parts[0].ast.name, xv: vs[0], variant: isTerminating(lin.a) ? "" : "frac" });
            }

            // ---------- Nakijken ----------
            function check11(raw, P, q) {
                if (P.type === "subst") return checkSubstLine(raw, P);
                if (P.type === "solve") return checkEquationLine(raw, P, q);
                return checkFormulaLine(raw, P);
            }

            // ---------- Animatiescherm ----------
            function chip11(ctx, html, type, badge, anim) { return ctx.chipBox([{ html: `<span>${html}</span>`, type }], { badge, animCls: anim || "anim-enter" }); }
            function stageGraph(P, extraYs) {
                if (P.graphOpt) return linGraph(Object.assign({}, P.graphOpt, { W: 300, H: 220 }));
                const C = P.ctx11;
                if (C) {
                    const xMax = P.type === "subst" ? Math.max(ctxXMax(C, P.a, P.b), P.x0) : ctxXMax(C, P.a, P.b);
                    const w = autoWindow(P.a, P.b, 0, xMax, extraYs);
                    return linGraph(Object.assign(w, { W: 300, H: 210, xlab: C.xHead, ylab: C.yHead }));
                }
                const xs = [-2, 8];
                if (P.type === "subst") { xs[0] = Math.min(-2, P.x0 - 1); xs[1] = Math.max(8, P.x0 + 1); }
                const w = autoWindow(P.a, P.b, xs[0], xs[1], (extraYs || []).concat([P.a * xs[0] + P.b, P.a * xs[1] + P.b].map(v => Math.max(-12, Math.min(14, v)))));
                return linGraph(Object.assign(w, { W: 300, H: 210 }));
            }
            // startpunt en een trapje: 1 (of de stap) naar rechts, rc · stap omhoog of omlaag
            function drawStairs(P, g, ctx, t0) {
                const st = P.type === "table" || P.type === "graph" || P.step !== 1 ? P.step : 1;
                const n = P.type === "graph" ? 1 : 2;
                ctx.schedule(() => {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    g.dot(0, P.b, { r: 5.5, fill: "#16a34a" });
                    g.text(0, P.b, ` startgetal ${fmt(P.b)}`, { dx: 7, dy: P.a > 0 ? 14 : -7, fill: "#15803d" });
                }, t0);
                let x = 0, y = P.b;
                for (let i = 0; i < n; i++) {
                    const xi = x, yi = y;
                    ctx.schedule(() => {
                        if (!ctx.silent) ctx.Sound.ping(i + 2);
                        g.seg(xi, yi, xi + st, yi, { stroke: "#64748b", "stroke-dasharray": "3 2" });
                        g.seg(xi + st, yi, xi + st, yi + P.a * st, { stroke: "#f59e0b", "stroke-width": 2.6 });
                        if (i === 0) g.text(xi + st, yi + P.a * st / 2, ` ${P.a > 0 ? "+" : "−"}${fmt(Math.abs(P.a * st))}`, { dx: 4, dy: 4 });
                        if (i === 0 && st !== 1) g.text(xi + st / 2, yi, `+${fmt(st)}`, { dy: P.a > 0 ? 13 : -5, "text-anchor": "middle", fill: "#475569" });
                        g.dot(xi + st, yi + P.a * st, { r: 3.5, fill: "#f59e0b" });
                    }, t0 + 700 + i * 650);
                    x += st; y += P.a * st;
                }
                return t0 + 700 + n * 650;
            }

            function render11Prev(P, k, ctx) {
                let html;
                if (P.type === "subst") html = k === 0 ? P.label : k === 1 ? P.substHtml : P.ansHtml;
                else if (P.type === "solve") html = k === 0 ? P.label : P.eqHtml;
                else html = k === 0 ? P.label : k === 1 ? `startgetal ${numHtml(P.b)}, rc ${numHtml(P.a)}` : P.formulaHtml;
                ctx.row.appendChild(chip11(ctx, html, k === 0 ? "group" : "var1", null, "none"));
            }

            function render11Step(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const C = P.ctx11;
                const T = P.type;
                // ----- Formule opstellen / tabel / grafiek -----
                if (T === "form" || T === "table" || T === "graph") {
                    if (k === 0) {
                        if (T === "table") { const d = document.createElement("div"); d.className = "anim-enter math-font"; d.innerHTML = P.tableHtml; col.appendChild(d); }
                        else if (T === "graph") { const g = stageGraph(P); g.line(P.a, P.b, {}, C ? 0 : undefined); P.graphPts.forEach(p => g.dot(p[0], p[1])); g.svg.classList.add("anim-enter"); col.appendChild(g.svg); }
                        else col.appendChild(chipsRow(ctx, P.given.map(gv => chip11(ctx, gv[0], gv[1], gv[2]))));
                        col.appendChild(chipsRow(ctx, [chip11(ctx, P.label, "group", "gevraagd")]));
                        return;
                    }
                    if (k === 1) {
                        if (T === "table") {
                            const d = document.createElement("div"); d.className = "anim-enter math-font"; d.innerHTML = P.tableHtml; col.appendChild(d);
                            ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(1); col.appendChild(chipsRow(ctx, [chip11(ctx, `${vHtml(P.xv)} = 0 → ${vHtml(P.yv)} = ${fmt(P.b)}`, "num", "startgetal")])); }, 500);
                            ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); col.appendChild(chipsRow(ctx, [chip11(ctx, `${vHtml(P.xv)} + ${fmt(P.step)}`, "one", "stap"), ctx.dot("→"), chip11(ctx, `${vHtml(P.yv)} ${P.a > 0 ? "+" : "−"} ${fmt(Math.abs(P.a * P.step))}`, "var2", "verandering")])); }, 1200);
                            ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(3); col.appendChild(chipsRow(ctx, [chip11(ctx, P.rcCalcHtml, "var1", "rc = toename per 1", "anim-flip")])); }, 2000);
                            return;
                        }
                        const g = stageGraph(P);
                        g.svg.classList.add("anim-enter");
                        col.appendChild(g.svg);
                        if (T === "graph") g.line(P.a, P.b, { stroke: "#93c5fd" }, C ? 0 : undefined);
                        const tEnd = drawStairs(P, g, ctx, 300);
                        ctx.schedule(() => col.appendChild(chipsRow(ctx, [chip11(ctx, `startgetal = ${numHtml(P.b)}`, "num"), chip11(ctx, P.rcCalcHtml, "var2", "rc", "anim-flip")])), tEnd);
                        return;
                    }
                    if (k === 2) {
                        const row = chipsRow(ctx, [chip11(ctx, `${vHtml(P.yv)} =`, "group")]);
                        col.appendChild(row);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); row.appendChild(chip11(ctx, numHtml(P.a), "var2", "rc", "anim-flip")); row.appendChild(ctx.dot("·")); row.appendChild(chip11(ctx, vHtml(P.xv), "one")); }, 400);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(3); row.appendChild(ctx.dot(P.b < 0 ? "−" : "+")); row.appendChild(chip11(ctx, numHtml(Math.abs(P.b)), "num", "startgetal", "anim-flip")); }, 1100);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip11(ctx, P.formulaHtml, "var1", "formule")); }, 1900);
                        return;
                    }
                    // k === 3: grafiek + controle met de NumWorks-tabel
                    const g = stageGraph(P);
                    g.svg.classList.add("anim-enter");
                    col.appendChild(g.svg);
                    const ln = g.line(P.a, P.b, {}, C ? 0 : undefined);
                    if (ln) { const len = Math.hypot(+ln.getAttribute("x2") - +ln.getAttribute("x1"), +ln.getAttribute("y2") - +ln.getAttribute("y1")); ln.style.strokeDasharray = len; ln.style.strokeDashoffset = ctx.silent ? 0 : len; ln.style.transition = `stroke-dashoffset ${0.9 * (ctx.speed || 1)}s ease`; requestAnimationFrame(() => requestAnimationFrame(() => { ln.style.strokeDashoffset = 0; })); }
                    ctx.schedule(() => {
                        if (!ctx.silent) ctx.Sound.step();
                        const nw = nwGrapher([{ expr: nwExpr(P.a, P.b), a: P.a, b: P.b }], {});
                        const xs = P.tableXs || (C ? [0, 1, 2, 3, 4].map(i => i * (C.steps[0])) : [0, 1, 2, 3, 4]);
                        nw.showList(0);
                        col.appendChild(nw.el);
                        ctx.schedule(() => { nw.showTable(xs); if (!ctx.silent) ctx.Sound.ping(3); }, 1100);
                    }, 1000);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip11(ctx, P.formulaHtml, "var1", "formule")); }, 2600);
                    return;
                }
                // ----- Formule gebruiken (invullen) -----
                if (T === "subst") {
                    if (k === 0) {
                        col.appendChild(chipsRow(ctx, [chip11(ctx, P.formulaHtml, "var1", "formule"), chip11(ctx, `${vHtml(P.xv)} = ${fmt(P.x0)}`, "num", "gegeven")]));
                        col.appendChild(chipsRow(ctx, [chip11(ctx, `${vHtml(P.yv)} = ?`, "group", "gevraagd")]));
                        return;
                    }
                    if (k === 1) {
                        col.appendChild(chipsRow(ctx, [chip11(ctx, P.formulaHtml, "var1", "formule")]));
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); col.appendChild(chipsRow(ctx, [chip11(ctx, `${vHtml(P.xv)} = ${fmt(P.x0)}`, "num", "invullen"), ctx.dot("→"), chip11(ctx, P.substHtml, "var2", "op de plaats van " + P.xv, "anim-flip")])); }, 600);
                        return;
                    }
                    if (k === 2) {
                        const row = chipsRow(ctx, [chip11(ctx, P.substHtml, "var2")]);
                        col.appendChild(row);
                        if (P.midHtml) ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); row.appendChild(ctx.dot("=")); row.appendChild(chip11(ctx, P.midHtml, "one", "eerst ×", "anim-flip")); }, 600);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); row.appendChild(ctx.dot("=")); row.appendChild(chip11(ctx, P.ansHtml.replace(/^.*= /, ""), "group", "antwoord", "anim-flip")); }, P.midHtml ? 1400 : 700);
                        return;
                    }
                    const g = stageGraph(P, [P.target]);
                    g.svg.classList.add("anim-enter");
                    g.line(P.a, P.b, {}, C ? 0 : undefined);
                    col.appendChild(g.svg);
                    ctx.schedule(() => {
                        if (!ctx.silent) ctx.Sound.ping(2);
                        g.seg(P.x0, 0, P.x0, P.target, { stroke: "#94a3b8", "stroke-dasharray": "3 2" });
                        g.seg(P.x0, P.target, 0, P.target, { stroke: "#94a3b8", "stroke-dasharray": "3 2" });
                        g.dot(P.x0, P.target, { r: 5, fill: "#f59e0b" });
                        g.text(P.x0, P.target, ` (${fmt(P.x0)}; ${fmt(P.target)})`, { dx: 6, dy: -6 });
                    }, 500);
                    ctx.schedule(() => {
                        const nw = nwGrapher([{ expr: nwExpr(P.a, P.b), a: P.a, b: P.b }], {});
                        const xs = [-2, -1, 0, 1, 2].map(i => P.x0 + i);
                        nw.showTable(xs, P.x0, ctx.hideAnswer);
                        col.appendChild(nw.el);
                        if (!ctx.silent) ctx.Sound.ping(3);
                    }, 1200);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip11(ctx, P.ansHtml, "var1", "antwoord")); }, 2000);
                    return;
                }
                // ----- Vergelijking oplossen -----
                if (k === 0) {
                    col.appendChild(chipsRow(ctx, [chip11(ctx, P.formulaHtml, "var1", "formule"), chip11(ctx, `${vHtml(P.yv)} = ${fmt(P.y0)}`, "num", "gegeven")]));
                    col.appendChild(chipsRow(ctx, [chip11(ctx, `${vHtml(P.xv)} = ?`, "group", "gevraagd")]));
                    return;
                }
                if (k === 1) {
                    col.appendChild(chipsRow(ctx, [chip11(ctx, P.formulaHtml, "var1", "formule"), chip11(ctx, `${vHtml(P.yv)} = ${fmt(P.y0)}`, "num", "invullen")]));
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); col.appendChild(chip11(ctx, P.eqHtml, "var2", "vergelijking", "anim-flip")); }, 700);
                    return;
                }
                if (k === 2) {
                    const nw = nwGrapher(P.nwFuncs, P.nwWin);
                    nw.showList(0);
                    col.appendChild(nw.el);
                    ctx.schedule(() => { nw.showList(1); if (!ctx.silent) ctx.Sound.step(); }, 600);
                    if (ctx.hideCalc) {
                        ctx.schedule(() => col.appendChild(chip11(ctx, `Grafiek → Berekenen → Snijpunt`, "one", "verder op je eigen NumWorks")), 1300);
                        return;
                    }
                    ctx.schedule(() => { nw.showGraph(); if (!ctx.silent) ctx.Sound.step(); }, 1300);
                    ctx.schedule(() => { nw.graph.menu(["Snijpunt", "Minimum", "Maximum", "Nulpunten"], 0); }, 2000);
                    ctx.schedule(() => { nw.graph.menu([]); nw.graph.point(P.solution, P.y0, fmtPt(P.solution), fmtPt(P.y0)); if (!ctx.silent) ctx.Sound.ping(4); }, 2700);
                    ctx.schedule(() => col.appendChild(chip11(ctx, `${vHtml(P.xv)} = ${fmt(P.solution)}`, "group", "snijpunt: x-coördinaat")), 3200);
                    return;
                }
                // k === 3: balansmethode
                const box = document.createElement("div");
                box.className = "anim-enter math-font";
                Object.assign(box.style, { background: "#fff", border: "1px solid var(--border-medium)", borderRadius: "12px", padding: "10px 14px", fontSize: "1.05rem" });
                col.appendChild(box);
                P.balRows.forEach((r, i) => ctx.schedule(() => {
                    if (!ctx.silent) ctx.Sound.ping(i + 1);
                    if (r.op) box.insertAdjacentHTML("beforeend", `<div style="display:grid; grid-template-columns:1fr auto 1fr; gap:8px; color:#b45309; font-size:0.85rem;"><span style="text-align:right">${r.op}</span><span></span><span>${r.op}</span></div>`);
                    box.insertAdjacentHTML("beforeend", `<div class="anim-enter" style="display:grid; grid-template-columns:1fr auto 1fr; gap:8px; ${i === P.balRows.length - 1 ? "font-weight:800; color:var(--emerald-dark);" : ""}"><span style="text-align:right">${r.l}</span><span>=</span><span>${r.r}</span></div>`);
                }, 300 + i * 900));
                ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip11(ctx, `${vHtml(P.xv)} = ${fmt(P.solution)}`, "group", "antwoord")); }, 400 + P.balRows.length * 900);
            }

            const APP = {
                categories: [
                    { name: "Formule opstellen", icon: "✏️", cls: "bg-slate-50 border-slate-200" },
                    { name: "Formule bij een tabel", icon: "📋", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Formule bij een grafiek", icon: "📈", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Formule gebruiken", icon: "🔢", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "Vergelijking oplossen", icon: "⚖️", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generate11,
                parseCustom: parseCustom11,
                customError: "Voer een lineaire formule in, bijvoorbeeld y = 2x + 3 of K = 2,5t + 15.",
                renderStep: render11Step,
                renderPrev: render11Prev,
                autoplayExtra: (P, k) => k === 0 ? 300 : P.type === "solve" ? (k === 2 ? 2400 : k === 3 ? 1500 + P.balRows.length * 900 : 900) : k === 3 ? 2400 : 1700,
                checkStep: check11,
                maxUnlocked: (P, q) => P.type === "solve" ? (q.steps.length ? 2 : 0) : P.type === "subst" ? (q.steps.length ? 1 : 0) : (q.params ? 1 : 0),
                animPos: (q) => q.solved ? 3 : q.problem.type === "solve" ? (q.steps.length ? 2 : 0) : q.problem.type === "subst" ? (q.steps.length ? 1 : 0) : (q.params ? 1 : 0),
                stepLabels: (P) => P.type === "solve" ? ["Opgave", "Vergelijking", "NumWorks", "Balansmethode"]
                    : P.type === "subst" ? ["Opgave", "Invullen", "Uitrekenen", "Grafiek"] : ["Opgave", "Startgetal en rc", "Formule", "Grafiek"],
                lockHint: (P, q, k) => {
                    if (P.type === "solve") return k === 1 ? "Schrijf eerst zelf de vergelijking op." : k === 2 ? "Schrijf eerst de vergelijking op, dan zie je hoe je hem op de NumWorks invoert." : "Los de vergelijking eerst zelf op.";
                    if (P.type === "subst") return k === 1 ? "Vul eerst zelf het getal in de formule in." : "Reken het eerst zelf uit.";
                    return k === 1 ? "Vul eerst zelf het startgetal en de rc in." : "Schrijf eerst zelf de formule op.";
                },
                emptyMsg: "Schrijf je stap op, bijvoorbeeld K = 2,5t + 15.",
                solvedSuffix: "Dit is het juiste antwoord."
            };
            APP.EXAMPLES = [
                buildP11("Formule opstellen", { a: 2, b: 3, ctx: null, variant: "" }),
                buildP11("Formule opstellen", { a: -2 / 3, b: 4, ctx: null, variant: "frac" }),
                buildP11("Formule opstellen", { a: 2.2, b: 3.5, ctx: CTX11[0] }),
                buildP11("Formule bij een tabel", { a: 3, b: -2, ctx: null, tstep: 1 }),
                buildP11("Formule bij een tabel", { a: -0.8, b: 6, ctx: null, tstep: 5 }),
                buildP11("Formule bij een tabel", { a: -5, b: 160, ctx: CTX11[4], tstep: 5 }),
                buildP11("Formule bij een grafiek", { a: 0.5, b: -1, ctx: null, graph: graphSpec(0.5, -1, null) }),
                buildP11("Formule bij een grafiek", { a: -2 / 3, b: 3, ctx: null, graph: graphSpec(-2 / 3, 3, null) }),
                buildP11("Formule bij een grafiek", { a: 2, b: 10, ctx: CTX11[5], graph: graphSpec(2, 10, CTX11[5]) }),
                buildP11("Formule gebruiken", { a: 3, b: -5, ctx: null, x0: 4 }),
                buildP11("Formule gebruiken", { a: -2, b: 7, ctx: null, x0: -3 }),
                buildP11("Formule gebruiken", { a: 2.2, b: 3.5, ctx: CTX11[0], x0: 12 }),
                buildP11("Vergelijking oplossen", { a: 3, b: -5, ctx: null, sol: 4 }),
                buildP11("Vergelijking oplossen", { a: -2, b: 7, ctx: null, sol: 6 }),
                buildP11("Vergelijking oplossen", { a: -2.5, b: 30, ctx: CTX11[1], sol: 8 })
            ];
