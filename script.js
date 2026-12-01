/* SAKHI – Women's Safety & Support Portal
 * All helpline numbers below are official national services in India (Government / statutory bodies).
 * Availability can vary by state; always fall back to 112. Nothing here is sent to a server. */
"use strict";

const H = {
  e112: { name: "Emergency Response (ERSS)", num: "112", note: "24×7 national emergency – police, fire, ambulance" },
  w181: { name: "Women Helpline", num: "181", note: "24×7 counselling & referral; varies by state" },
  w1091: { name: "Women in Distress (Police)", num: "1091", note: "Operational in many states; varies by state" },
  ncw: { name: "NCW WhatsApp Helpline", num: "7827170170", note: "National Commission for Women – domestic violence support" },
  nalsa: { name: "NALSA Legal Aid", num: "15100", note: "Free legal aid helpline" },
  tele: { name: "Tele-MANAS", num: "14416", note: "Free 24×7 mental health support (also 1-800-891-4416)" },
  cyber: { name: "Cyber Crime Helpline", num: "1930", note: "Online fraud & cyber crime; report at cybercrime.gov.in" },
  child: { name: "Child Helpline", num: "1098", note: "For girls under 18" },
  amb: { name: "Ambulance", num: "108", note: "Medical emergency; varies by state" },
};

const CATS = [
  { id: "safety", ico: "🛡️", title: "Women's Safety", desc: "Stalking, eve-teasing, threats, unsafe travel, online abuse.",
    keys: ["stalk","follow","unsafe","threat","eve","teas","street","travel","cab","online","cyber","morph","photo","blackmail"],
    lines: ["e112","w181","w1091","cyber"],
    orgs: [["National Cyber Crime Reporting Portal","https://cybercrime.gov.in"],["NCW Online Complaint","https://ncwapps.nic.in"]],
    steps: ["If in danger, call 112 immediately or press the SOS button in the 112 India app.","Move to a crowded, well-lit place; share live location with a trusted person.","For online abuse, take screenshots with dates and report at cybercrime.gov.in or 1930.","File an FIR at any police station – a Zero FIR can be filed regardless of jurisdiction."] },
  { id: "domestic", ico: "🏠", title: "Domestic Violence", desc: "Physical, emotional, sexual or economic abuse at home, dowry harassment.",
    keys: ["husband","hit","beat","in-law","dowry","home","domestic","abuse","partner","family"],
    lines: ["w181","e112","ncw"],
    orgs: [["One Stop Centres (Sakhi) – Ministry of WCD","https://wcd.gov.in"],["NCW Online Complaint","https://ncwapps.nic.in"]],
    steps: ["Call 181 to reach counselling and be referred to a One Stop Centre (shelter, medical, legal, police help under one roof).","Contact the Protection Officer of your district under the PWDVA, 2005.","You may seek protection, residence and monetary relief orders from the Magistrate.","Keep medical records and evidence safely; free legal aid via 15100."] },
  { id: "workplace", ico: "💼", title: "Workplace Harassment", desc: "Sexual harassment, unwelcome behaviour, hostile work environment.",
    keys: ["boss","office","work","colleague","manager","job","posh","workplace"],
    lines: ["w181","nalsa"],
    orgs: [["SHe-Box (Sexual Harassment electronic Box)","https://shebox.wcd.gov.in"],["NCW Online Complaint","https://ncwapps.nic.in"]],
    steps: ["Write down each incident: date, time, words/actions, witnesses.","File a written complaint with your organisation's Internal Committee (IC) within 3 months (extendable).","If there is no IC or you work in the unorganised sector, approach the district Local Committee.","You can also file on SHe-Box; criminal offences can be reported to police."] },
  { id: "legal", ico: "⚖️", title: "Legal Assistance", desc: "Free lawyers, FIR help, divorce, maintenance, property rights.",
    keys: ["lawyer","legal","court","fir","divorce","maintenance","custody","property","police refused"],
    lines: ["nalsa","w181"],
    orgs: [["National Legal Services Authority (NALSA)","https://nalsa.gov.in"],["Tele-Law (Dept. of Justice)","https://www.tele-law.in"]],
    steps: ["All women are entitled to free legal aid under the Legal Services Authorities Act, 1987.","Call 15100 or visit your District Legal Services Authority (DLSA) at the district court.","If police refuse your FIR, send the complaint in writing to the Superintendent of Police or approach the Magistrate.","Ask for a copy of the FIR – it is free and your right."] },
  { id: "financial", ico: "💰", title: "Financial Support", desc: "Economic abuse, livelihood, schemes, maintenance, bank fraud.",
    keys: ["money","financ","loan","job","income","fraud","maintenance","scheme","bank"],
    lines: ["w181","nalsa","cyber"],
    orgs: [["myScheme – Government schemes finder","https://www.myscheme.gov.in"],["Ministry of Women & Child Development","https://wcd.gov.in"]],
    steps: ["Search eligible government schemes on myScheme.gov.in.","Maintenance can be claimed from husband under Section 144 BNSS (earlier Sec 125 CrPC) – free legal aid helps.","For financial fraud, call 1930 immediately to block the transaction.","Open a bank account in your own name and keep documents safe."] },
  { id: "mental", ico: "💜", title: "Mental Health & Emotional Support", desc: "Stress, anxiety, depression, trauma, feeling alone.",
    keys: ["sad","depress","anxi","stress","lonely","alone","suicid","cry","mental","panic","trauma","hopeless"],
    lines: ["tele","w181","e112"],
    orgs: [["Tele-MANAS – Ministry of Health","https://telemanas.mohfw.gov.in"],["NIMHANS","https://nimhans.ac.in"]],
    steps: ["Call Tele-MANAS 14416 – free, confidential, 24×7, in many languages.","Talk to someone you trust; you do not have to carry this alone.","If you feel like harming yourself, call 112 or go to the nearest hospital now.","Small routines – sleep, food, a short walk – help while you seek support."] },
];

const RIGHTS = [
  ["Zero FIR", "You can file an FIR at any police station, regardless of where the crime happened. It will be transferred to the right station (Sec 173 BNSS)."],
  ["Protection from Domestic Violence Act, 2005", "Covers physical, sexual, verbal, emotional and economic abuse. You can get protection, residence, monetary and custody orders."],
  ["POSH Act, 2013", "Every workplace with 10+ employees must have an Internal Committee to handle sexual harassment complaints."],
  ["Right to free legal aid", "Every woman is entitled to free legal services regardless of income (Legal Services Authorities Act, 1987)."],
  ["Statement & arrest safeguards", "A woman's statement can be recorded at her residence; women generally cannot be arrested after sunset and before sunrise except in exceptional cases with a magistrate's permission."],
  ["Right to privacy", "The identity of a survivor of sexual offence must not be disclosed (Sec 72 BNS)."],
  ["Dowry Prohibition Act, 1961", "Giving or taking dowry is a punishable offence."],
  ["Equal pay", "Equal remuneration for equal work is guaranteed under the Code on Wages, 2019."],
];

const NEARBY = [
  { ico: "🚓", t: "Police Stations", q: "police station" },
  { ico: "🏥", t: "One Stop Centres (Sakhi)", q: "one stop centre women" },
  { ico: "⚖️", t: "Legal Services Authority", q: "district legal services authority" },
  { ico: "🤝", t: "Women Support Organisations", q: "women support NGO" },
  { ico: "🏨", t: "Hospitals", q: "hospital" },
];

const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Navigation */
$("#menuBtn").addEventListener("click", (e) => {
  const open = $("#navLinks").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));
$("#quickExit").addEventListener("click", () => window.location.replace("https://www.google.com"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && e.shiftKey) window.location.replace("https://www.google.com"); });

/* Categories */
$("#catGrid").innerHTML = CATS.map((c) => `<button class="card cat" data-cat="${c.id}"><div class="ico">${c.ico}</div><h3>${c.title}</h3><p>${c.desc}</p></button>`).join("");
document.querySelectorAll(".cat").forEach((b) => b.addEventListener("click", () => showCategory(b.dataset.cat, true)));

function lineCard(k) { const h = H[k]; return `<div class="res"><h4>${h.name}</h4><a class="num" href="tel:${h.num}">${h.num}</a><div class="tag">${h.note}</div></div>`; }

function showCategory(id, scroll) {
  const c = CATS.find((x) => x.id === id); if (!c) return;
  document.querySelectorAll(".cat").forEach((b) => b.classList.toggle("active", b.dataset.cat === id));
  $("#finderResult").innerHTML = `<h3>${c.ico} ${c.title}</h3>
    <h4>Verified helplines</h4><div class="res-grid">${c.lines.map(lineCard).join("")}</div>
    <h4>Official organisations & portals</h4><div class="res-grid">${c.orgs.map(([n, u]) => `<div class="res"><h4>${n}</h4><a href="${u}" target="_blank" rel="noopener noreferrer">${u.replace("https://", "")} ↗</a></div>`).join("")}</div>
    <div class="guide"><h4>What you can do next</h4><ol>${c.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div>`;
  if (scroll) $("#finder").scrollIntoView({ behavior: "smooth" });
}

function matchCategory(text) {
  const t = text.toLowerCase(); let best = null, score = 0;
  CATS.forEach((c) => { const s = c.keys.filter((k) => t.includes(k)).length; if (s > score) { score = s; best = c; } });
  return best;
}
function runFinder() {
  const v = $("#finderInput").value.trim(); if (!v) return;
  const c = matchCategory(v);
  if (c) showCategory(c.id, false);
  else $("#finderResult").innerHTML = `<p>I couldn't match that to a category. Please pick one above, or call <a href="tel:181">181</a> to talk to a counsellor.</p>`;
}
$("#finderBtn").addEventListener("click", runFinder);
$("#finderInput").addEventListener("keydown", (e) => { if (e.key === "Enter") runFinder(); });

/* Emergency */
$("#emGrid").innerHTML = ["e112","w181","w1091","ncw","nalsa","tele","cyber","child","amb"].map((k) => { const h = H[k]; return `<a class="em" href="tel:${h.num}"><div class="num">${h.num}</div><h3>${h.name}</h3><small>${h.note}</small></a>`; }).join("");

/* Rights */
$("#rightsList").innerHTML = RIGHTS.map(([t, b]) => `<details><summary>${t}</summary><div class="body">${b}</div></details>`).join("");

/* Nearby (location stays in browser; only used to build a map link) */
let coords = null;
function renderNearby() {
  const city = $("#cityInput").value.trim();
  $("#nearGrid").innerHTML = NEARBY.map((n) => {
    const url = coords ? `https://www.google.com/maps/search/${encodeURIComponent(n.q)}/@${coords.lat},${coords.lng},14z`
      : `https://www.google.com/maps/search/${encodeURIComponent(n.q + (city ? " near " + city : " near me"))}`;
    return `<a class="card" href="${url}" target="_blank" rel="noopener noreferrer"><div style="font-size:2rem">${n.ico}</div><h3>${n.t}</h3><p class="muted">Open map search ↗</p></a>`;
  }).join("");
}
$("#locBtn").addEventListener("click", () => {
  if (!navigator.geolocation) { $("#locStatus").textContent = "Location isn't supported here – please type your city."; return; }
  $("#locStatus").textContent = "Getting your location…";
  navigator.geolocation.getCurrentPosition(
    (p) => { coords = { lat: p.coords.latitude.toFixed(3), lng: p.coords.longitude.toFixed(3) }; $("#locStatus").textContent = "✓ Using approximate location (not stored)."; renderNearby(); },
    () => { $("#locStatus").textContent = "Location permission denied – type your city instead."; });
});
$("#cityInput").addEventListener("input", () => { coords = null; renderNearby(); });
renderNearby();

/* Feedback – DEMO: stored only in this browser's localStorage, no personal data */
$("#feedbackForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const rating = new FormData(e.target).get("rating");
  let text = $("#fbText").value.trim()
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[removed]").replace(/\+?\d[\d\s-]{8,}\d/g, "[removed]");
  const all = JSON.parse(localStorage.getItem("sakhi_feedback_demo") || "[]");
  all.push({ rating, text, at: new Date().toISOString().slice(0, 10) });
  localStorage.setItem("sakhi_feedback_demo", JSON.stringify(all));
  e.target.reset();
  $("#fbMsg").textContent = `Thank you 💜 Your feedback was saved (demo – this browser only). Total entries: ${all.length}.`;
});

/* ---------- Sakhi Assistant (chatbot) ----------
 * An AI-style conversational assistant using intent detection (keyword scoring + danger detection).
 * Runs fully in the browser so conversations stay private. */
const chat = $("#chat"), body = $("#chatBody");
const CHIPS = ["I'm in danger now", "Domestic violence", "Harassment at work", "I need a lawyer", "I feel very low", "Online abuse"];
function addMsg(html, who) { const d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; }
function openChat() {
  chat.classList.add("open"); chat.setAttribute("aria-hidden", "false");
  if (!body.children.length) {
    addMsg("Namaste, I'm <strong>Sakhi</strong> 💜 You're safe to talk here – nothing you type leaves your device. What's troubling you?", "bot");
    $("#chips").innerHTML = CHIPS.map((c) => `<button type="button">${c}</button>`).join("");
    $("#chips").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => send(b.textContent)));
  }
  $("#chatText").focus();
}
document.querySelectorAll("[data-open-chat]").forEach((b) => b.addEventListener("click", openChat));
$("#chatClose").addEventListener("click", () => { chat.classList.remove("open"); chat.setAttribute("aria-hidden", "true"); });

function reply(text) {
  const t = text.toLowerCase();
  if (/danger|kill|attack|help me|emergency|right now|hurt me|bachao|unsafe now/.test(t))
    return `🚨 Please call <a href="tel:112">112</a> now. If you can't speak, stay on the line or use the SOS in the 112 India app. Move toward people or a lit area if possible. I'm here when you're safe.`;
  if (/suicid|end my life|kill myself|don't want to live|die/.test(t))
    return `I'm really glad you told me. You matter. Please call Tele-MANAS <a href="tel:14416">14416</a> (free, 24×7) or <a href="tel:112">112</a> right now. If you can, stay near someone you trust.`;
  if (/^(hi|hello|hey|namaste)\b/.test(t)) return "Hello 💜 Tell me in your own words what's happening, and I'll help you find the right support.";
  if (/thank/.test(t)) return "You're welcome. Reaching out takes courage. Is there anything else I can help with?";
  const c = matchCategory(t);
  if (c) {
    showCategory(c.id, false);
    return `That sounds like <strong>${c.title}</strong>. I'm sorry you're going through this.<br><br><strong>First step:</strong> ${c.steps[0]}<br><br>Helplines: ${c.lines.map((k) => `<a href="tel:${H[k].num}">${H[k].name} ${H[k].num}</a>`).join(", ")}.<br><br>I've opened full guidance in the Support Finder on the page.`;
  }
  return `I want to make sure I understand. Could you tell me a little more – is it about safety, home, work, legal, money or how you're feeling? You can also call <a href="tel:181">181</a> to talk to a trained counsellor.`;
}
function send(text) {
  if (!text.trim()) return;
  addMsg(esc(text), "user");
  setTimeout(() => addMsg(reply(text), "bot"), 450);
}
$("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); send($("#chatText").value); $("#chatText").value = ""; });
