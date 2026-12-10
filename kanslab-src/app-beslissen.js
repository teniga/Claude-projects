            /* =================================================================
               6. OPGAVEN 11.2 — BESLISSEN OP GROND VAN EEN STEEKPROEF
                  hypothesen, overschrijdingskans (X of X̄), kritiek gebied (eenzijdig)
               ================================================================= */
            const CAT_HYP = "Hypothesen opstellen";
            const CAT_P1 = "Overschrijdingskans: één waarneming";
            const CAT_PM = "Overschrijdingskans: gemiddelde";
            const CAT_KG = "Kritiek gebied";

            function hypFromStory(cat, st, side, mu0, sigma, alpha, alphaPct) {
                return buildHypOnly(cat, {
                    param: "μ", value: mu0, side, alpha, alphaPct,
                    text: `${st.claim(mu0)}${nl(sigma)}${st.unit === "punten" ? "" : " " + st.unit}. ${st.susp[side]}`,
                    susp: st.susp[side], label: `${st.icon} ${st.what}: hypothesen`,
                    claimShort: `μ = ${nl(mu0)}`, suspShort: st.h1[side](mu0)
                });
            }

            function generateBeslissen(catChoice, mode) {
                const cats = [CAT_HYP, CAT_P1, CAT_PM, CAT_KG];
                const cat = catChoice === "mixed" ? randChoice(cats) : catChoice;
                const story = mode === "verhaal" ? "random" : mode === "mixed" ? (Math.random() < 0.5 ? "random" : null) : null;
                if (cat === CAT_HYP) {
                    const st = randChoice(NT_STORIES);
                    return hypFromStory(cat, st, randChoice(["lt", "gt"]), randChoice(st.mus), randChoice(st.sigmas), randChoice([0.05, 0.01, 0.1]), Math.random() < 0.5);
                }
                if (cat === CAT_P1) return generateNormToets(cat, { method: "p", mean: false, side: "random", story });
                if (cat === CAT_PM) return generateNormToets(cat, { method: "p", mean: true, side: "random", story });
                return generateNormToets(cat, { method: "kg", mean: true, side: "random", story });
            }

            const APP = {
                categories: [
                    { name: CAT_HYP, icon: "⚖️", cls: "bg-slate-50 border-slate-200" },
                    { name: CAT_P1, icon: "1️⃣", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: CAT_PM, icon: "📊", cls: "bg-amber-50/50 border-amber-200" },
                    { name: CAT_KG, icon: "🚧", cls: "bg-indigo-50/50 border-indigo-200" }
                ],
                generate: generateBeslissen,
                parseCustom: () => null,
                customError: "Eigen opgaven invoeren kan in dit lab niet. Kies een voorbeeld of klik op 🎲 Willekeurige opgave.",
                renderStep: renderNormToets,
                renderPrev: renderNormToetsPrev,
                autoplayExtra: (P, k) => k === 1 ? 1000 : k === 2 ? 1600 : k === 3 ? 4900 : 300,
                checkStep: h11NormCheck,
                maxUnlocked: h11Unlocked,
                lockHint: (P, q, k) => {
                    if (P.hypOnly || k === 1) return "Stel eerst zelf de hypothesen op (de rij hierboven).";
                    if (k === 2) return P.method === "kg" ? "Schrijf eerst zelf de vergelijking voor de grens g op." : "Schrijf eerst zelf de overschrijdingskans op als kansnotatie, zonder antwoord.";
                    return q.steps.length ? "Vul eerst zelf μ en σ in." : "Schrijf eerst de kansnotatie op en vul daarna μ en σ in.";
                },
                emptyMsg: "Schrijf eerst de kansnotatie op, bijvoorbeeld P(X̄ ≥ 503,5) =",
                solvedSuffix: "De toets is helemaal uitgevoerd."
            };
            const S0 = NT_STORIES;
            APP.EXAMPLES = [
                hypFromStory(CAT_HYP, S0[0], "lt", 1000, 5, 0.05, false),
                hypFromStory(CAT_HYP, S0[1], "gt", 40, 4, 0.01, true),
                hypFromStory(CAT_HYP, S0[4], "gt", 30, 4, 0.1, true),

                buildNormToets(CAT_P1, { method: "p", mean: false, mu0: 80, sigma: 6, n: 1, side: "gt", alpha: 0.05, obs: 91, story: null }),
                buildNormToets(CAT_P1, { method: "p", mean: false, mu0: 1000, sigma: 5, n: 1, side: "lt", alpha: 0.05, obs: 991.2, story: S0[0] }),
                buildNormToets(CAT_P1, { method: "p", mean: false, mu0: 1500, sigma: 10, n: 1, side: "gt", alpha: 0.01, obs: 1521, story: S0[2] }),

                buildNormToets(CAT_PM, { method: "p", mean: true, mu0: 500, sigma: 12, n: 36, side: "gt", alpha: 0.05, obs: 503.5, story: null }),
                buildNormToets(CAT_PM, { method: "p", mean: true, mu0: 40, sigma: 4, n: 25, side: "lt", alpha: 0.05, obs: 38.9, story: S0[1] }),
                buildNormToets(CAT_PM, { method: "p", mean: true, mu0: 100, sigma: 15, n: 36, side: "gt", alpha: 0.01, obs: 106.1, story: S0[3], alphaPct: true }),

                buildNormToets(CAT_KG, { method: "kg", mean: true, mu0: 500, sigma: 12, n: 36, side: "gt", alpha: 0.05, obs: 503.5, story: null }),
                buildNormToets(CAT_KG, { method: "kg", mean: true, mu0: 30, sigma: 4, n: 16, side: "gt", alpha: 0.05, obs: 31.4, story: S0[4] }),
                buildNormToets(CAT_KG, { method: "kg", mean: true, mu0: 1500, sigma: 10, n: 25, side: "lt", alpha: 0.05, obs: 1495.8, story: S0[2] })
            ];
