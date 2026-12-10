                /* ---------- Invulrijen (H11): hypothesen, beslissing, conclusie, ... ----------
                   P.forms = [{ id, phase: "pre"|"post", tag, badge, promptHtml,
                                fields: [{ type: "text"|"choice", labelHtml, options, width, numeric, br, after, optional }],
                                check(vals, q) -> { status: "ok"|"typo"|"wrong", msg }, summaryHtml(vals), askMsg (vervolgopdracht na deze rij), okMsg, animStep }]
                   pre: vóór de formulestappen; post: na het goede antwoord.
                   Met P.noFormula is de opgave klaar na de laatste rij. */
                const formRow = document.getElementById("form-row");
                function pendingForm(q) {
                    if (!q || q.solved || !q.problem.forms) return null;
                    if (q.problem.xCheck && !q.xdef) return null;
                    const done = q.formsDone || {};
                    for (const f of q.problem.forms) {
                        if (done[f.id]) continue;
                        if (f.phase === "post" && !q.answerDone) return null;
                        return f;
                    }
                    return null;
                }
                const FBTN = "px-2.5 py-1 text-sm rounded-lg border font-semibold transition-colors ";
                function drawForm(q, f) {
                    q.formDraft = q.formDraft || {};
                    const d = q.formDraft[f.id] || (q.formDraft[f.id] = f.fields.map(() => ""));
                    formRow.innerHTML = "";
                    const wrap = document.createElement("div");
                    wrap.className = "flex items-start gap-3";
                    wrap.innerHTML = `<span class="w-16 shrink-0 text-xs font-bold text-blue-700 uppercase tracking-wide pt-2">${f.tag || "Invullen"}</span>`;
                    const body = document.createElement("div");
                    body.className = "flex-1 min-w-0 flex flex-col gap-2";
                    if (f.promptHtml) body.insertAdjacentHTML("beforeend", `<div class="text-sm text-slate-600">${formatMathText(f.promptHtml)}</div>`);
                    let line = null;
                    const newLine = () => { line = document.createElement("div"); line.className = "flex flex-wrap items-center gap-2"; body.appendChild(line); };
                    newLine();
                    const texts = [];
                    f.fields.forEach((fl, i) => {
                        if (fl.br && line.children.length) newLine();
                        if (fl.labelHtml) line.insertAdjacentHTML("beforeend", `<span class="math-font ${fl.type === "choice" ? "text-base" : "text-lg"} text-slate-900">${formatMathText(fl.labelHtml)}</span>`);
                        if (fl.type === "choice") {
                            const g = document.createElement("div");
                            g.className = "inline-flex flex-wrap gap-1.5";
                            fl.options.forEach((opt, oi) => {
                                const b = document.createElement("button");
                                b.type = "button";
                                const sel = d[i] === String(oi);
                                b.className = FBTN + (sel ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-300 text-slate-800 hover:bg-blue-50 hover:border-blue-300");
                                b.innerHTML = formatMathText(opt);
                                b.addEventListener("click", () => { d[i] = String(oi); drawForm(q, f); });
                                g.appendChild(b);
                            });
                            line.appendChild(g);
                        } else {
                            const inp = document.createElement("input");
                            inp.type = "text";
                            inp.autocomplete = "off";
                            if (fl.numeric) inp.setAttribute("inputmode", "decimal");
                            inp.placeholder = fl.placeholder || "…";
                            inp.className = (fl.width || "w-24") + " px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200";
                            inp.value = d[i] || "";
                            inp.addEventListener("input", () => { d[i] = inp.value; });
                            inp.addEventListener("keydown", (e) => {
                                if (e.key !== "Enter") return;
                                e.preventDefault();
                                const k = texts.indexOf(inp);
                                if (k < texts.length - 1 && !texts[k + 1].value.trim()) texts[k + 1].focus(); else checkForm();
                            });
                            texts.push(inp);
                            line.appendChild(inp);
                        }
                        if (fl.after) line.insertAdjacentHTML("beforeend", `<span class="math-font text-lg text-slate-900">${formatMathText(fl.after)}</span>`);
                    });
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "px-3.5 py-1 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm transition-colors";
                    btn.textContent = "Controleer ↵";
                    btn.addEventListener("click", checkForm);
                    if (f.fields.some(fl => fl.br)) newLine();
                    line.appendChild(btn);
                    wrap.appendChild(body);
                    formRow.appendChild(wrap);
                    return texts;
                }
                function checkForm() {
                    const q = questions[currentIndex];
                    const f = pendingForm(q);
                    if (!f) return;
                    const vals = ((q.formDraft && q.formDraft[f.id]) || f.fields.map(() => "")).map(v => String(v).trim());
                    const miss = f.fields.findIndex((fl, i) => !fl.optional && vals[i] === "");
                    if (miss >= 0) { setFeedback("warning", f.fields[miss].type === "choice" ? "Maak bij elk onderdeel een keuze." : "Vul alle vakjes in."); Sound.error(); return; }
                    const res = f.check(vals, q) || { status: "ok" };
                    if (res.status === "wrong") { setFeedback("error", res.msg); Sound.error(); return; }
                    q.formsDone = Object.assign({}, q.formsDone || {});
                    q.formsDone[f.id] = { vals, note: res.status === "typo" ? res.msg : "", html: f.summaryHtml ? f.summaryHtml(vals) : vals.join(" ") };
                    const next = pendingForm(q);
                    if (!next && (f.phase === "post" || q.problem.noFormula)) {
                        q.solved = true;
                        Sound.success();
                        setFeedback("solved", (res.status === "typo" ? res.msg + " " : "") + (q.problem.solvedMsg || "Uitstekend! Alles klopt."));
                        loadProblemIntoAnimation(q.problem, 3, false);
                        renderCurrentQuestion();
                        return;
                    }
                    Sound.ping(3);
                    const msg = [res.status === "typo" ? "Goed! " + res.msg : "Goed!", f.okMsg || "", f.askMsg || (next ? "" : (q.problem.afterFormsMsg || ""))].filter(Boolean).join(" ");
                    setFeedback("step", msg);
                    if (f.animStep !== undefined) loadProblemIntoAnimation(q.problem, f.animStep, false);
                    renderCurrentQuestion();
                    if (f.animStep === undefined) renderAnimStep(true);
                }
                // Al ingevulde rijen in het stappenoverzicht
                function formSummaryRows(P, q, phase) {
                    (P.forms || []).filter(f => f.phase === phase && q.formsDone && q.formsDone[f.id]).forEach(f => {
                        const fd = q.formsDone[f.id];
                        const r = document.createElement("div");
                        r.className = "px-4 py-1.5 bg-white flex items-center justify-between gap-2";
                        r.innerHTML = `<div class="flex items-center gap-3 min-w-0"><span class="w-16 shrink-0 text-xs font-bold text-slate-400 uppercase">${f.tag || ""}</span><span class="math-font text-base font-semibold text-slate-900">${formatMathText(fd.html)}</span></div>` +
                            `<span class="shrink-0 px-2 py-0.5 rounded-full text-xs font-bold ${fd.note ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}" title="${fd.note.replace(/"/g, "")}">${fd.note ? "✓ let op" : "✓ " + (f.badge || "goed")}</span>`;
                        stepsContainer.appendChild(r);
                    });
                }
