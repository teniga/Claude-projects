            // =================================================================
            //  DOCENTOVERZICHT: resultaten uit Forms/Excel plakken → klassenoverzicht per vaardigheid
            // =================================================================
            const $ = id => document.getElementById(id);
            const esc = t => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
            const SKILLS = Object.keys(ADVICE);
            const SHORT = {
                "9.1 Laplace": "Laplace", "9.1 Zonder terugleggen": "Zonder terugl.", "9.1 Kansverdeling": "Kans­verdeling", "9.1 Verwachtingswaarde": "E(X)",
                "9.2 X benoemen": "X benoemen", "9.2 Kansnotatie": "Notatie", "9.2 Parameters n en p": "n en p", "9.2 NumWorks & afronden": "NumWorks",
                "9.3 Kansnotatie": "Notatie", "9.3 Parameters μ en σ": "μ en σ", "9.3 NumWorks & afronden": "NumWorks",
                "9.4 Kansvergelijking": "Vergelijking", "9.4 Parameters μ en σ": "μ en σ", "9.4 Oplossen & afronden": "Oplossen",
                "9.4 Normaal → kans p": "Normaal → p", "9.4 Binomiaal met p": "Binom. met p",
                "1.1 Formule opstellen": "Formule", "1.1 Formule gebruiken": "Invullen", "1.1 Vergelijking oplossen": "Vergelijking",
                "1.2 Richtingscoëfficiënt": "rc", "1.2 Lijn door twee punten": "Lijn door 2 ptn",
                "1.3 Interpoleren en extrapoleren": "Inter-/extra­poleren", "1.3 Evenredigheid": "Evenredig",
                "1.4 Lineair of niet": "Lineair?", "1.4 Model opstellen": "Model", "1.4 Model gebruiken": "Model gebruiken",
                "1.4 Geldigheid": "Geldigheid", "1.4 Twee modellen": "Twee modellen",
                "11.1 Wortel-n-wet": "Wortel-n-wet", "11.1 Verschillende variabelen": "Versch. variabelen", "11.1 Kans met S of X̄": "Kans S of X̄", "11.1 Steekproefgrootte n": "n bepalen",
                "11.2 Hypothesen": "Hypothesen", "11.2 Overschrijdingskans": "Overschr.kans", "11.2 Kritiek gebied": "Kritiek gebied", "11.2 Besluit & conclusie": "Besluit",
                "11.3 Eenzijdig of tweezijdig": "Een-/tweezijdig", "11.3 Tweezijdig toetsen": "Tweezijdig", "11.3 ½α & besluit": "½α & besluit",
                "11.4 X en hypothesen": "X en hypothesen", "11.4 Overschrijdingskans": "Overschr.kans", "11.4 Kritiek gebied": "Kritiek gebied", "11.4 Besluit & conclusie": "Besluit"
            };
            const SEC_COLOR = { "11.1": "bg-violet-50 text-violet-800", "11.2": "bg-sky-50 text-sky-800", "11.3": "bg-emerald-50 text-emerald-800", "11.4": "bg-amber-50 text-amber-800", "1.1": "bg-violet-50 text-violet-800", "1.2": "bg-sky-50 text-sky-800", "1.3": "bg-emerald-50 text-emerald-800", "1.4": "bg-amber-50 text-amber-800", "9.1": "bg-violet-50 text-violet-800", "9.2": "bg-sky-50 text-sky-800", "9.3": "bg-emerald-50 text-emerald-800", "9.4": "bg-amber-50 text-amber-800" };
            const SKILL_RE = /^(.*?):\s*(\d+)%\s*\((\d+)\/(\d+)(?:\s*\+(\d+)\s*verb\.?)?\)\s*$/;
            const DATE_RE = /\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4}(\s+\d{1,2}:\d{2}(:\d{2})?)?/;
            const STORE_KEY = "docentH9-plak";

            // Hoofdstuk van een vaardigheid: "1.2 …" → "H1", "11.3 …" → "H11"
            const chOf = k => { const m = String(k).match(/^(\d+)\./); return m ? "H" + m[1] : "?"; };
            const secOf = k => { const m = String(k).match(/^\d+\.\d+/); return m ? m[0] : "?"; };
            const chNum = c => parseInt(String(c).slice(1), 10) || 999;
            const KLAS_RE = /^klas\s+([^·]+?)\s*·\s*/i;
            const avgOf = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;

            let records = [];
            let sortKey = "name", sortDir = 1, selected = null;

            const pctClass = p => p == null ? "bg-slate-100 text-slate-400" : p >= 80 ? "bg-emerald-500 text-white" : p >= 50 ? "bg-amber-400 text-amber-950" : "bg-red-500 text-white";
            const pctText = p => p == null ? "–" : `${Math.round(p)}%`;
            const toNum = t => { const v = parseFloat(String(t).replace(",", ".")); return isNaN(v) ? null : v; };

            // ---------- Plakken → records ----------
            // Excel zet cellen met een regeleinde tussen "aanhalingstekens"; die regeleinden horen bij de cel, niet bij een nieuwe rij
            function splitTsv(text) {
                const rows = [];
                let row = [], cell = "", i = 0, quoted = false, atStart = true;
                const s = String(text).replace(/\r\n?/g, "\n");
                while (i < s.length) {
                    const ch = s[i];
                    if (quoted) {
                        if (ch === '"' && s[i + 1] === '"') { cell += '"'; i += 2; continue; }
                        if (ch === '"' && (i + 1 >= s.length || s[i + 1] === "\t" || s[i + 1] === "\n")) { quoted = false; i++; continue; }
                        cell += ch; i++; continue;
                    }
                    if (ch === '"' && atStart) { quoted = true; atStart = false; i++; continue; }
                    if (ch === "\t") { row.push(cell); cell = ""; atStart = true; i++; continue; }
                    if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; atStart = true; i++; continue; }
                    cell += ch; atStart = false; i++;
                }
                row.push(cell); rows.push(row);
                return rows.map(r => r.map(c => c.replace(/\s+/g, " ").trim()));
            }
            // Vaardigheden-cel zonder controlecode (oudere versie van de toets)
            const isSkillCell = t => { const parts = t.split(/;\s*/); return parts.length > 0 && parts.every(p0 => SKILL_RE.test(p0.trim())); };
            function parseRows(text) {
                const out = [];
                // Alle cellen achter elkaar (regeleinden maken dan niet meer uit); elke inzending eindigt met de cel met de controlecode
                const tokens = [].concat(...splitTsv(text)).filter(c => c !== "");
                const groups = [];
                let start = 0;
                tokens.forEach((t, k) => {
                    if (!CODE_RE.test(t) && !isSkillCell(t)) return;
                    if (k - start >= 6) groups.push(tokens.slice(start, k + 1));
                    start = k + 1;
                });
                groups.forEach((cells, idx) => {
                    const j = cells.length - 1;
                    const m = cells[j].match(CODE_RE);
                    const vals = cells.slice(j - 6, j).concat([m ? cells[j].replace(CODE_RE, "") : cells[j]]);
                    const before = cells.slice(0, j - 6);
                    const skills = {};
                    vals[6].split(/;\s*/).forEach(part => {
                        const sm = part.trim().match(SKILL_RE);
                        if (sm) skills[sm[1].trim()] = { pct: +sm[2], r1: +sm[3], total: +sm[4], r2: sm[5] ? +sm[5] : 0 };
                    });
                    const dates = before.filter(c => DATE_RE.test(c));
                    out.push({
                        row: idx,
                        name: vals[0] || "?",
                        account: before.length ? before[before.length - 1] : "",
                        email: before.find(c => c.includes("@")) || "",
                        date: dates.length ? dates[dates.length - 1] : "",
                        code: vals[1], klas: (vals[2].match(KLAS_RE) || [, ""])[1].toUpperCase(), onderdeel: vals[2].replace(KLAS_RE, ""),
                        score: toNum(vals[3]), r1txt: vals[4], r2txt: vals[5],
                        skills, ok: m ? controlCode(vals) === m[1].toUpperCase() : null
                    });
                });
                return out;
            }

            // ---------- Filteren en sorteren ----------
            function visible() {
                const fc = $("f-code").value, fo = $("f-onderdeel").value, q = $("f-search").value.trim().toLowerCase();
                const fk = $("f-klas").value, fh = $("f-hfd").value;
                let list = records.filter(r => (!fc || r.code === fc) && (!fo || r.onderdeel === fo) && (!fk || r.klas === fk)
                    && (!fh || Object.keys(r.skills).some(k => chOf(k) === fh)) && (!q || (r.name + " " + r.account + " " + r.email).toLowerCase().includes(q)));
                if ($("f-latest").checked) {
                    const last = new Map();
                    list.forEach(r => last.set(((r.email || r.name) + "|" + r.code + "|" + r.onderdeel).toLowerCase(), r));
                    list = list.filter(r => last.get(((r.email || r.name) + "|" + r.code + "|" + r.onderdeel).toLowerCase()) === r);
                }
                if ($("f-merge").checked) list = mergePerStudent(list);
                const cp = (r, c) => { const v = Object.keys(r.skills).filter(k => chOf(k) === c).map(k => r.skills[k].pct); return v.length ? avgOf(v) : -1; };
                const val = r => sortKey === "name" ? r.name.toLowerCase() : sortKey === "klas" ? (r.klas || "") + r.name.toLowerCase() : sortKey === "score" ? (r.score == null ? -1 : r.score)
                    : sortKey === "ok" ? (r.ok === true ? 2 : r.ok === null ? 1 : 0) : sortKey.startsWith("ch:") ? cp(r, sortKey.slice(3)) : (r.skills[sortKey] ? r.skills[sortKey].pct : -1);
                return list.slice().sort((a, b) => { const x = val(a), y = val(b); return (x < y ? -1 : x > y ? 1 : 0) * sortDir || a.row - b.row; });
            }
            // Alle toetsen van één leerling in één rij: per vaardigheid telt de meest recente uitslag
            function mergePerStudent(list) {
                const groups = new Map();
                list.forEach(r => {
                    const key = (r.email || r.name).toLowerCase();
                    if (!groups.has(key)) groups.set(key, []);
                    groups.get(key).push(r);
                });
                return [...groups.values()].map(parts => {
                    if (parts.length === 1) return parts[0];
                    parts.sort((a, b) => a.row - b.row);
                    const lastP = parts[parts.length - 1];
                    const skills = {};
                    parts.forEach(p0 => Object.keys(p0.skills).forEach(k => { skills[k] = Object.assign({ from: p0.onderdeel }, p0.skills[k]); }));
                    const pcts = Object.values(skills).map(x => x.pct);
                    return {
                        row: 100000 + parts[0].row, merged: true, parts,
                        name: lastP.name, account: lastP.account, email: lastP.email, date: lastP.date, klas: lastP.klas,
                        code: [...new Set(parts.map(p0 => p0.code))].join(", "),
                        onderdeel: parts.map(p0 => p0.onderdeel).join(" + "),
                        score: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length * 10) / 10 : null,
                        skills,
                        ok: parts.some(p0 => p0.ok === false) ? false : parts.some(p0 => p0.ok === null) ? null : true
                    };
                });
            }
            function usedSkills(list) {
                const set = new Set();
                list.forEach(r => Object.keys(r.skills).forEach(k => set.add(k)));
                const known = SKILLS.filter(k => set.has(k));
                return known.concat([...set].filter(k => !SKILLS.includes(k)).sort());
            }
            function fillSelect(el, values, allLabel) {
                const cur = el.value;
                el.innerHTML = `<option value="">${allLabel}</option>` + values.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
                if (values.includes(cur)) el.value = cur;
            }

            // ---------- Tekenen ----------
            function render() {
                const has = records.length > 0;
                $("overview").classList.toggle("hidden", !has);
                $("empty").classList.toggle("hidden", has);
                if (!has) return;
                const list = visible();
                const fh = $("f-hfd").value;
                const allSkills = usedSkills(list);
                const skills = fh ? allSkills.filter(k => chOf(k) === fh) : allSkills;
                const chapters = [...new Set(allSkills.map(chOf))].sort((a, b) => chNum(a) - chNum(b));
                // Score: in een hoofdstuk het Ø van de vaardigheden van dat hoofdstuk (bij samenvoegen), anders de toetsscore
                const scoreOf = r => {
                    if (fh && r.merged) { const v = Object.keys(r.skills).filter(k => chOf(k) === fh).map(k => r.skills[k].pct); return v.length ? Math.round(avgOf(v) * 10) / 10 : null; }
                    return r.score;
                };
                const chPct = (r, c) => { const v = Object.keys(r.skills).filter(k => chOf(k) === c).map(k => r.skills[k].pct); return v.length ? avgOf(v) : null; };
                const cols = fh ? skills.map(k => ({ key: k, sec: secOf(k), label: SHORT[k] || k.replace(/^\d+\.\d+\s*/, ""), title: k, cell: r => r.skills[k] || null }))
                    : chapters.map(c => ({ key: "ch:" + c, sec: "Hoofdstukken", label: c, title: `${c}: gemiddelde van de vaardigheden`, cell: r => { const p = chPct(r, c); return p == null ? null : { pct: Math.round(p), chapter: true }; } }));
                if (selected) selected = list.find(x => x.row === selected.row) || null;

                // Samenvatting
                const scores = fh ? list.map(scoreOf).filter(v => v != null) : [].concat(...list.map(r => r.merged ? r.parts.map(p0 => p0.score) : [r.score])).filter(v => v != null);
                const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
                const bad = list.filter(r => r.ok === false).length;
                const skillAvg = {};
                cols.forEach(c => { const v = list.map(c.cell).filter(Boolean).map(x => x.pct); skillAvg[c.key] = v.length ? { avg: avgOf(v), n: v.length } : null; });
                skills.forEach(k => {
                    const v = list.filter(r => r.skills[k]).map(r => r.skills[k].pct);
                    skillAvg[k] = v.length ? { avg: v.reduce((a, b) => a + b, 0) / v.length, n: v.length } : null;
                });
                const weakest = skills.filter(k => skillAvg[k]).sort((a, b) => skillAvg[a].avg - skillAvg[b].avg).slice(0, 3).filter(k => skillAvg[k].avg < 80);
                $("summary").innerHTML = `
                    <div class="lab-card p-3"><div class="text-xs font-bold uppercase tracking-wide text-slate-500">${$("f-merge").checked ? "Leerlingen" : "Inzendingen"}</div><div class="text-2xl font-extrabold text-slate-900">${list.length}</div><div class="text-xs text-slate-500">${records.length} geplakt in totaal</div></div>
                    <div class="lab-card p-3"><div class="text-xs font-bold uppercase tracking-wide text-slate-500">Gemiddelde score</div><div class="text-2xl font-extrabold ${avg == null ? "text-slate-400" : avg >= 80 ? "text-emerald-700" : avg >= 55 ? "text-amber-600" : "text-red-700"}">${avg == null ? "–" : String(Math.round(avg * 10) / 10).replace(".", ",") + "%"}</div><div class="text-xs text-slate-500">${scores.length ? `laagste ${String(Math.min(...scores)).replace(".", ",")}% · hoogste ${String(Math.max(...scores)).replace(".", ",")}%` : ""}</div></div>
                    <div class="lab-card p-3"><div class="text-xs font-bold uppercase tracking-wide text-slate-500">Controlecode</div><div class="text-2xl font-extrabold ${bad ? "text-red-700" : "text-emerald-700"}">${bad ? `${bad} ✗` : "alles ✓"}</div><div class="text-xs text-slate-500">${bad ? "aangepast na het openen van Forms" : "niets aangepast"}</div></div>
                    <div class="lab-card p-3 sm:col-span-2 lg:col-span-1"><div class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">Klassikaal herhalen</div>${weakest.length ? weakest.map(k => `<div class="flex items-center justify-between gap-2 text-sm"><span class="font-semibold text-slate-800">${esc(k)}</span><span class="px-1.5 rounded text-xs font-bold ${pctClass(skillAvg[k].avg)}">${pctText(skillAvg[k].avg)}</span></div>`).join("") : `<div class="text-sm font-semibold text-emerald-700">Alle vaardigheden gemiddeld ≥ 80%</div>`}</div>`;

                // Tabel
                const arrow = k => sortKey === k ? (sortDir > 0 ? " ▲" : " ▼") : "";
                const th = (k, label, extra) => `<th data-sort="${esc(k)}" class="cursor-pointer select-none px-1.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 ${extra || ""}">${label}${arrow(k)}</th>`;
                const secs = [];
                cols.forEach(c => { if (!secs.length || secs[secs.length - 1].s !== c.sec) secs.push({ s: c.sec, n: 1 }); else secs[secs.length - 1].n++; });
                let html = `<table class="w-full border-collapse text-sm"><thead>
                    <tr><th colspan="2" class="sticky left-0 bg-white"></th>${secs.map(x => `<th colspan="${x.n}" class="px-1 py-1 text-xs font-extrabold border-l-2 border-white ${SEC_COLOR[x.s] || "bg-slate-50 text-slate-700"}">${x.s === "Hoofdstukken" ? "Hoofdstukken (klik een hoofdstuk aan in het filter voor de vaardigheden)" : "§" + esc(x.s)}</th>`).join("")}<th></th></tr>
                    <tr class="border-b border-slate-200">${th("name", "Leerling", "text-left sticky left-0 bg-white min-w-[10rem]")}${th("score", fh ? `Score ${esc(fh)}` : ($("f-merge").checked ? `<span title="Bij samengevoegde leerlingen: gemiddelde van de vaardigheden (Ø)">Score</span>` : "Score"), "text-center")}${cols.map(c => th(c.key, `<span class="block leading-tight text-[0.7rem]" title="${esc(c.title)}">${esc(c.label)}</span>`, "text-center w-16")).join("")}${th("ok", "Code", "text-center")}</tr></thead><tbody>`;
                list.forEach(r => {
                    const isSel = selected && selected.row === r.row;
                    html += `<tr data-row="${r.row}" class="border-b border-slate-100 cursor-pointer ${isSel ? "bg-blue-50" : "hover:bg-slate-50"}">
                        <td class="sticky left-0 ${isSel ? "bg-blue-50" : "bg-white"} px-1.5 py-1"><div class="font-semibold ${r.ok === false ? "text-red-700" : "text-slate-900"} leading-tight">${esc(r.name)}</div><div class="text-[0.7rem] text-slate-500 leading-tight">${r.klas ? `<span class="font-bold text-slate-700">${esc(r.klas)}</span> · ` : ""}${r.merged ? `${r.parts.length} toetsen samengevoegd` : esc(r.code)}${r.date ? " · " + esc(r.date.split(" ")[0]) : ""}</div></td>
                        <td class="px-1 py-1 text-center"><span class="inline-block min-w-[3.2rem] px-1.5 py-0.5 rounded font-extrabold ${pctClass(scoreOf(r))}" title="${r.merged ? "gemiddelde van de vaardigheden (Ø)" : ""}">${scoreOf(r) == null ? "–" : (r.merged ? "Ø " : "") + String(scoreOf(r)).replace(".", ",") + "%"}</span></td>
                        ${cols.map(c => { const s = c.cell(r); return `<td class="p-0.5 text-center"><div class="rounded py-1 text-xs font-bold ${pctClass(s ? s.pct : null)}" title="${s ? (s.chapter ? `${esc(c.title)}` : `${esc(c.key)}: ${s.r1}/${s.total} in één keer goed${s.r2 ? `, ${s.r2} verbeterd` : ""}${s.from ? ` (uit: ${esc(s.from)})` : ""}`) : "niet getoetst"}">${pctText(s ? s.pct : null)}</div></td>`; }).join("")}
                        <td class="px-1 py-1 text-center font-bold ${r.ok === true ? "text-emerald-600" : r.ok === null ? "text-slate-400" : "text-red-600"}" title="${r.ok === true ? "ongewijzigd" : r.ok === null ? "geen controlecode (ingestuurd met een oudere versie van de toets)" : "aangepast na het openen van Forms"}">${r.ok === true ? "✓" : r.ok === null ? "?" : "✗"}</td></tr>`;
                });
                html += `</tbody><tfoot><tr class="border-t-2 border-slate-300"><td class="sticky left-0 bg-white px-1.5 py-1.5 font-extrabold text-slate-800">${$("f-klas").value ? "Gemiddelde " + esc($("f-klas").value) : "Gemiddelde"}</td><td class="text-center"><span class="inline-block min-w-[3.2rem] px-1.5 py-0.5 rounded font-extrabold ${pctClass(avg)}">${avg == null ? "–" : Math.round(avg) + "%"}</span></td>${cols.map(c => `<td class="p-0.5 text-center"><div class="rounded py-1 text-xs font-extrabold ring-2 ring-slate-300 ${pctClass(skillAvg[c.key] ? skillAvg[c.key].avg : null)}" title="${skillAvg[c.key] ? skillAvg[c.key].n + " leerlingen" : ""}">${pctText(skillAvg[c.key] ? skillAvg[c.key].avg : null)}</div></td>`).join("")}<td></td></tr></tfoot></table>`;
                $("grid").innerHTML = html;
                $("grid").querySelectorAll("th[data-sort]").forEach(el => el.addEventListener("click", () => {
                    const k = el.getAttribute("data-sort");
                    if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = k === "name" ? 1 : -1; }
                    render();
                }));
                $("grid").querySelectorAll("tr[data-row]").forEach(el => el.addEventListener("click", () => {
                    const r = list.find(x => x.row === +el.getAttribute("data-row"));
                    selected = selected && selected.row === r.row ? null : r;
                    render();
                    if (selected) $("detail").scrollIntoView({ behavior: "smooth", block: "nearest" });
                }));
                renderDetail();
            }

            function renderDetail() {
                const r = selected;
                $("detail").classList.toggle("hidden", !r);
                if (!r) return;
                const rows = usedSkills([r]).sort((a, b) => chNum(chOf(a)) - chNum(chOf(b))).map(k => {
                    const s = r.skills[k];
                    return `<tr class="border-t border-slate-100"><td class="py-1 pr-3 text-sm font-semibold text-slate-800">${esc(k)}</td><td class="py-1 pr-3 text-sm text-slate-600 whitespace-nowrap">${s.r1}/${s.total} goed${s.r2 ? ` + ${s.r2} verbeterd` : ""}</td><td class="py-1 w-40"><div class="h-2.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full ${s.pct >= 80 ? "bg-emerald-500" : s.pct >= 50 ? "bg-amber-400" : "bg-red-500"}" style="width:${s.pct}%"></div></div></td><td class="py-1 pl-2 text-sm font-bold text-right">${s.pct}%</td></tr>`;
                }).join("");
                const adv = usedSkills([r]).filter(k => r.skills[k].pct < 80 && ADVICE[k]).map(k => `<li><strong>${esc(k)}:</strong> ${esc(ADVICE[k])}</li>`).join("");
                $("detail").innerHTML = `
                    <div class="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <div class="text-xl font-extrabold text-slate-900">${esc(r.name)}${r.klas ? ` <span class="text-base font-bold text-slate-500">· ${esc(r.klas)}</span>` : ""}</div>
                            <div class="text-xs text-slate-500">${r.account && r.account !== r.name ? `account: ${esc(r.account)} · ` : ""}${esc(r.email)}${r.date ? " · " + esc(r.date) : ""}</div>
                            ${r.merged ? `<div class="text-xs text-slate-500 mt-0.5">Samengevoegd uit ${r.parts.length} toetsen (per vaardigheid de meest recente uitslag):</div><ul class="text-xs text-slate-600 list-disc pl-4">${r.parts.map(p0 => `<li>${esc(p0.onderdeel)} · toetscode ${esc(p0.code)} · <strong>${p0.score == null ? "–" : String(p0.score).replace(".", ",") + "%"}</strong>${p0.date ? " · " + esc(p0.date) : ""}${p0.ok === false ? ' · <span class="text-red-700 font-bold">✗ aangepast</span>' : ""}</li>`).join("")}</ul>` : `<div class="text-xs text-slate-500">${esc(r.onderdeel)} · toetscode ${esc(r.code)} · ${esc(r.r1txt)} · ${esc(r.r2txt)}</div>`}
                            ${r.ok === true ? "" : r.ok === null ? `<div class="mt-1 text-sm font-semibold text-slate-600">? Geen controlecode: ingestuurd met een oudere versie van de toets.</div>` : `<div class="mt-1 text-sm font-bold text-red-700">✗ De gegevens zijn aangepast na het openen van Forms. Vertrouw deze uitslag niet.</div>`}
                        </div>
                        <div class="flex items-center gap-2"><span class="text-3xl font-extrabold ${r.score >= 80 ? "text-emerald-700" : r.score >= 55 ? "text-amber-600" : "text-red-700"}">${r.score == null ? "–" : (r.merged ? "Ø " : "") + String(r.score).replace(".", ",") + "%"}</span>
                            <button id="detail-close" type="button" class="no-print px-2 py-1 text-sm rounded-lg bg-slate-100 hover:bg-slate-200">✕</button></div>
                    </div>
                    <table class="w-full mt-2">${rows}</table>
                    ${adv ? `<div class="mt-2 text-sm font-extrabold text-slate-800">Advies</div><ul class="list-disc pl-5 text-sm text-slate-700 space-y-0.5">${adv}</ul>` : `<div class="mt-2 text-sm font-bold text-emerald-700">Alle vaardigheden ≥ 80%.</div>`}`;
                $("detail-close").addEventListener("click", () => { selected = null; render(); });
            }

            // ---------- Invoer ----------
            function load(text, save) {
                records = parseRows(text);
                selected = null;
                fillSelect($("f-code"), [...new Set(records.map(r => r.code))].sort(), "Alle toetscodes");
                fillSelect($("f-onderdeel"), [...new Set(records.map(r => r.onderdeel))].sort(), "Alle onderdelen");
                fillSelect($("f-klas"), [...new Set(records.map(r => r.klas).filter(Boolean))].sort(), "Alle klassen");
                fillSelect($("f-hfd"), [...new Set([].concat(...records.map(r => Object.keys(r.skills).map(chOf))))].filter(c => c !== "?").sort((a, b) => chNum(a) - chNum(b)), "Alle hoofdstukken (overzicht)");
                $("paste-msg").textContent = text.trim() ? (records.length ? `${records.length} inzending(en) ingelezen.` : "Geen inzendingen gevonden. Kopieer de rijen uit Excel met de kolommen Naam t/m Vaardigheden.") : "";
                $("paste-msg").className = "text-sm font-semibold " + (records.length ? "text-emerald-700" : "text-amber-700");
                if (save) { try { localStorage.setItem(STORE_KEY, text); } catch (e) { /* geen opslag */ } }
                render();
            }
            $("paste-btn").addEventListener("click", () => load($("paste-input").value, true));
            $("paste-input").addEventListener("paste", () => setTimeout(() => load($("paste-input").value, true), 0));
            $("clear-btn").addEventListener("click", () => {
                if (!confirm("Geplakte resultaten wissen?")) return;
                $("paste-input").value = "";
                try { localStorage.removeItem(STORE_KEY); } catch (e) { /* geen opslag */ }
                load("", false);
            });
            ["f-code", "f-onderdeel", "f-klas", "f-hfd", "f-latest", "f-merge"].forEach(id => $(id).addEventListener("change", render));
            $("f-search").addEventListener("input", render);
            $("print-btn").addEventListener("click", () => window.print());

            // Voorbeeld met verzonnen leerlingen (om te zien hoe het werkt)
            $("demo-btn").addEventListener("click", () => {
                const names = ["Anna de Vries", "Bram Jansen", "Chloë Bakker", "Daan Visser", "Emma Smit", "Finn Meijer", "Gijs de Boer", "Hanna Mulder", "Isa de Groot", "Jesse Bos", "Lotte Vos", "Milan Peters"];
                let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
                const rows = [];
                ["H1", "H9"].forEach((ch, ci) => names.forEach((n, i) => {
                    const klas = i < 7 ? "4V1" : "4V2";
                    const secSkills = SKILLS.filter(k => chOf(k) === ch && !/X benoemen|Normaal → kans p|Binomiaal met p/.test(k));
                    const ability = 0.35 + rnd() * 0.6;
                    let tot = 0, r1 = 0, r2 = 0, pts = 0;
                    const sk = secSkills.map(k => {
                        const t = 1 + Math.floor(rnd() * 3); let a = 0, b = 0;
                        for (let x = 0; x < t; x++) { const hard = /NumWorks|Kansnotatie|Vergelijking|Geldigheid|Twee modellen/.test(k) ? 0.15 : 0; if (rnd() < ability - hard) a++; else if (rnd() < 0.5) b++; }
                        tot += t; r1 += a; r2 += b; pts += a + 0.75 * b;
                        return `${k}: ${Math.round((a + 0.75 * b) / t * 100)}% (${a}/${t}${b ? ` +${b} verb.` : ""})`;
                    });
                    const vals = [n, ch + "A", `klas ${klas} · ${ch} compleet · 12 vragen`, String(Math.round(pts / tot * 1000) / 10).replace(".", ","), `${r1} van ${tot} in één keer goed`, `${r2} verbeterd · ${tot - r1 - r2} fout`, sk.join("; ")];
                    const code = controlCode(vals);
                    if (ci === 1 && i === 4) vals[3] = "96"; // na het insturen aangepast
                    const d = ci ? "8-12-2026" : "15-9-2026";
                    rows.push([String(rows.length + 1), d + " 10:0" + (i % 10), d + " 10:3" + (i % 10), n.toLowerCase().replace(/[^a-z]/g, ".") + "@school.nl", n].concat(vals.slice(0, 6), [vals[6] + " || controlecode: " + code]).join("\t"));
                }));
                $("paste-input").value = rows.join("\n");
                load($("paste-input").value, false);
            });

            try { const saved = localStorage.getItem(STORE_KEY); if (saved) { $("paste-input").value = saved; load(saved, false); } else render(); } catch (e) { render(); }
