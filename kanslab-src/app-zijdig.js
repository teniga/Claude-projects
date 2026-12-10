            /* =================================================================
               6. OPGAVEN 11.3 — EENZIJDIG EN TWEEZIJDIG TOETSEN
               ================================================================= */
            const CAT_ZIJ = "Eenzijdig of tweezijdig";
            const CAT_TP = "Tweezijdig: overschrijdingskans";
            const CAT_TK = "Tweezijdig: kritiek gebied";
            const CAT_MIX = "Gemengd: een- of tweezijdig";

            function hypFromStory3(cat, st, side, mu0, sigma, alpha, alphaPct) {
                return buildHypOnly(cat, {
                    param: "μ", value: mu0, side, alpha, alphaPct,
                    text: `${st.claim(mu0)}${nl(sigma)}${st.unit === "punten" ? "" : " " + st.unit}. ${st.susp[side]}`,
                    susp: st.susp[side], label: `${st.icon} ${st.what}: ${side === "ne" ? "tweezijdig?" : "eenzijdig?"}`,
                    claimShort: `μ = ${nl(mu0)}`, suspShort: st.h1[side](mu0)
                });
            }

            function generateZijdig(catChoice, mode) {
                const cats = [CAT_ZIJ, CAT_TP, CAT_TK, CAT_MIX];
                const cat = catChoice === "mixed" ? randChoice(cats) : catChoice;
                const story = mode === "verhaal" ? "random" : mode === "mixed" ? (Math.random() < 0.5 ? "random" : null) : null;
                if (cat === CAT_ZIJ) {
                    const st = randChoice(NT_STORIES);
                    const side = randChoice(["ne", "ne", "lt", "gt"]);
                    return hypFromStory3(cat, st, side, randChoice(st.mus), randChoice(st.sigmas), randChoice([0.05, 0.01, 0.1]), Math.random() < 0.5);
                }
                if (cat === CAT_TP) return generateNormToets(cat, { method: "p", mean: true, side: "ne", story });
                if (cat === CAT_TK) return generateNormToets(cat, { method: "kg", mean: true, side: "ne", story });
                return generateNormToets(cat, { method: randChoice(["p", "kg"]), mean: true, side: "any", story });
            }

            const APP = {
                categories: [
                    { name: CAT_ZIJ, icon: "↔️", cls: "bg-slate-50 border-slate-200" },
                    { name: CAT_TP, icon: "📊", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: CAT_TK, icon: "🚧", cls: "bg-amber-50/50 border-amber-200" },
                    { name: CAT_MIX, icon: "✨", cls: "bg-indigo-50/50 border-indigo-200" }
                ],
                generate: generateZijdig,
                parseCustom: () => null,
                customError: "Eigen opgaven invoeren kan in dit lab niet. Kies een voorbeeld of klik op 🎲 Willekeurige opgave.",
                renderStep: renderNormToets,
                renderPrev: renderNormToetsPrev,
                autoplayExtra: (P, k) => k === 1 ? 1000 : k === 2 ? 1600 : k === 3 ? 4900 : 300,
                checkStep: h11NormCheck,
                maxUnlocked: h11Unlocked,
                lockHint: (P, q, k) => {
                    if (P.hypOnly || k === 1) return "Stel eerst zelf de hypothesen op (de rij hierboven). Let op: eenzijdig of tweezijdig?";
                    if (k === 2) return P.method === "kg" ? "Schrijf eerst zelf de vergelijking voor de grens g op." : "Schrijf eerst zelf de overschrijdingskans op als kansnotatie, zonder antwoord.";
                    return q.steps.length ? "Vul eerst zelf μ en σ in." : "Schrijf eerst de kansnotatie op en vul daarna μ en σ in.";
                },
                emptyMsg: "Schrijf eerst de kansnotatie op, bijvoorbeeld P(X̄ ≥ 503,5) =",
                solvedSuffix: "De toets is helemaal uitgevoerd."
            };
            const S3 = NT_STORIES;
            APP.EXAMPLES = [
                hypFromStory3(CAT_ZIJ, S3[0], "ne", 1000, 5, 0.05, false),
                hypFromStory3(CAT_ZIJ, S3[2], "lt", 1500, 10, 0.05, true),
                hypFromStory3(CAT_ZIJ, S3[3], "ne", 100, 15, 0.01, true),

                buildNormToets(CAT_TP, { method: "p", mean: true, mu0: 500, sigma: 12, n: 36, side: "ne", alpha: 0.05, obs: 504.1, story: null }),
                buildNormToets(CAT_TP, { method: "p", mean: true, mu0: 1000, sigma: 5, n: 25, side: "ne", alpha: 0.05, obs: 998.1, story: S3[0] }),
                buildNormToets(CAT_TP, { method: "p", mean: true, mu0: 30, sigma: 4, n: 16, side: "ne", alpha: 0.1, obs: 31.8, story: S3[4], alphaPct: true }),

                buildNormToets(CAT_TK, { method: "kg", mean: true, mu0: 500, sigma: 12, n: 36, side: "ne", alpha: 0.05, obs: 495.6, story: null }),
                buildNormToets(CAT_TK, { method: "kg", mean: true, mu0: 40, sigma: 4, n: 25, side: "ne", alpha: 0.05, obs: 41.2, story: S3[1] }),
                buildNormToets(CAT_TK, { method: "kg", mean: true, mu0: 1500, sigma: 10, n: 64, side: "ne", alpha: 0.01, obs: 1503.5, story: S3[2] }),

                buildNormToets(CAT_MIX, { method: "p", mean: true, mu0: 100, sigma: 15, n: 25, side: "gt", alpha: 0.05, obs: 105.4, story: S3[3] }),
                buildNormToets(CAT_MIX, { method: "kg", mean: true, mu0: 50, sigma: 4, n: 36, side: "lt", alpha: 0.05, obs: 48.8, story: S3[1] }),
                buildNormToets(CAT_MIX, { method: "p", mean: true, mu0: 1500, sigma: 12, n: 36, side: "ne", alpha: 0.05, obs: 1495.2, story: S3[2] })
            ];
            // Verkenmodus: bij tweezijdige kritieke gebieden ook de rechtergrens apart kunnen bekijken
            APP.EXAMPLES.filter(P => P.nextStage).forEach(P => {
                const P2 = P.nextStage;
                P2.btnHtml = `${P.btnHtml} (rechtergrens)`;
                P.btnHtml = `${P.btnHtml} (linkergrens)`;
                APP.EXAMPLES.splice(APP.EXAMPLES.indexOf(P) + 1, 0, P2);
            });
