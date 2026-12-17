/*
 * Cartes Linky TIC : cartes du tableau de bord Home Assistant pour l'add-on Linky TIC
 * (https://github.com/Marlboro62/linky-tic-addon). Un seul fichier, deux cartes :
 *
 *   custom:linky-tic-journee-card  la journée en cours : ruban heure par heure, tarif et prix en cours,
 *                                  HC / HP, couleurs Tempo, mois, mensualité, pic de puissance
 *                                  (s'adapte à l'option du compteur : Tempo, heures creuses ou base)
 *   custom:linky-tic-solaire-card  la production injectée et le rachat EDF OA : tirelire de l'année de
 *                                  contrat, autoconsommation, amortissement, calendrier de 365 jours
 *
 * Les entités sont trouvées seules (appareil « Linky TIC » de l'export MQTT avec découverte) ; les courbes
 * viennent des statistiques de Home Assistant (linky_tic:conso_…, index d'injection).
 */

(() => {
const CARD_VERSION = "0.1.5";
const LOGO = "data:image/webp;base64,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";
const PREFIXE = "sensor.linky_tic_";

/* ------------------------------------------------------------ utilitaires */

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nf = (n, d = 1) => (n === null || n === undefined || !Number.isFinite(n) ? "—"
  : n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }));
const kwh = (n) => (n === null || n === undefined || !Number.isFinite(n) ? "—" : nf(n, Math.abs(n) < 10 ? 2 : 1));
const eur = (n) => (n === null || n === undefined || !Number.isFinite(n) ? "—"
  : n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const minuit = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const jourIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const debutStat = (p) => new Date(typeof p.start === "number" ? p.start : Date.parse(p.start));

const COULEURS_TEMPO = {
  BLEU: { lib: "Bleu", fond: "var(--lt-bleu-f)", texte: "var(--lt-bleu-t)" },
  BLANC: { lib: "Blanc", fond: "var(--lt-blanc-f)", texte: "var(--lt-blanc-t)" },
  ROUGE: { lib: "Rouge", fond: "var(--lt-rouge-f)", texte: "var(--lt-rouge-t)" },
};
// Séries horaires publiées par Linky TIC (statistiques linky_tic:conso_…) selon l'option du compteur
const SERIES = {
  TEMPO: [
    { id: "bleu_hc", lib: "Bleu HC", c: "#7fb4ef", hc: true }, { id: "bleu_hp", lib: "Bleu HP", c: "#3a86e0" },
    { id: "blanc_hc", lib: "Blanc HC", c: "#d7dbe0", hc: true }, { id: "blanc_hp", lib: "Blanc HP", c: "#98a2ad" },
    { id: "rouge_hc", lib: "Rouge HC", c: "#ff9a9a", hc: true }, { id: "rouge_hp", lib: "Rouge HP", c: "#ef4b4b" },
  ],
  HC: [{ id: "hc", lib: "HC", c: "#4a8fd8", hc: true }, { id: "hp", lib: "HP", c: "#e0823d" }],
  BASE: [{ id: "base", lib: "Base", c: "#6fd46f" }],
};
const optionDe = (ngtf) => {
  const t = String(ngtf || "").toUpperCase();
  if (/TEMPO|BBR|BLEU|BLANC|ROUGE/.test(t)) return "TEMPO";
  if (/BASE/.test(t)) return "BASE";
  if (/CREUSE|PLEINE|\bHC|\bHP/.test(t)) return "HC";
  return null;
};

const STYLE = `
:host { display: block; }
ha-card { overflow: hidden; }
.c { padding: 16px 18px; font-size: 13px; color: var(--lt-texte); background: var(--lt-fond); border-radius: var(--ha-card-border-radius, 16px); }
.th-linky { --lt-fond: radial-gradient(120% 80% at 0% 0%, #1d2a20 0%, #131815 60%); --lt-texte: #e8efe9; --lt-doux: #8fa394;
  --lt-tuile: rgba(255,255,255,.04); --lt-bord: rgba(126,224,131,.16); --lt-accent: #7ee083; --lt-piste: rgba(255,255,255,.07);
  --lt-bleu-f: rgba(58,134,224,.22); --lt-bleu-t: #8cc0f5; --lt-blanc-f: rgba(220,225,230,.18); --lt-blanc-t: #e4e8ec;
  --lt-rouge-f: rgba(239,75,75,.22); --lt-rouge-t: #ff9f9f; }
.th-ha { --lt-fond: var(--ha-card-background, var(--card-background-color)); --lt-texte: var(--primary-text-color); --lt-doux: var(--secondary-text-color);
  --lt-tuile: var(--secondary-background-color); --lt-bord: var(--divider-color); --lt-accent: var(--primary-color); --lt-piste: var(--divider-color);
  /* Couleurs Tempo mêlées à la couleur du texte : plus foncées sur un thème clair, plus claires sur un thème sombre */
  --lt-bleu-f: rgba(58,134,224,.18); --lt-bleu-t: color-mix(in srgb, #3a86e0 65%, var(--primary-text-color));
  --lt-blanc-f: color-mix(in srgb, var(--primary-text-color) 10%, transparent); --lt-blanc-t: var(--primary-text-color);
  --lt-rouge-f: rgba(239,75,75,.18); --lt-rouge-t: color-mix(in srgb, #ef4b4b 65%, var(--primary-text-color)); }
.ent { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px; }
.marque { display: flex; align-items: center; gap: 10px; min-width: 0; }
.marque img { width: 34px; height: 34px; flex: none; }
.titre { font-size: 16px; font-weight: 500; }
.sous { color: var(--lt-doux); font-size: 12px; }
.doux { color: var(--lt-doux); font-size: 12px; }
.grand { font-size: 30px; font-weight: 500; line-height: 1.1; }
.grand small { font-size: 15px; color: var(--lt-doux); font-weight: 400; }
.pill { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px; white-space: nowrap; }
.tuiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
.tuile { background: var(--lt-tuile); border: 1px solid var(--lt-bord); border-radius: 12px; padding: 9px 11px; cursor: pointer; min-width: 0; }
/* Tuiles étroites : texte en gras réduit avec la largeur (« Dépassement » entier), 15 px au plus */
.tuile { container-type: inline-size; }
.tuile b { font-weight: 500; font-size: clamp(12px, 14cqi, 15px); display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.barre { display: flex; height: 8px; border-radius: 999px; overflow: hidden; background: var(--lt-piste); margin-top: 4px; }
.ligne { display: flex; justify-content: space-between; gap: 8px; }
.bon { color: var(--lt-accent); } .mauvais { color: #ff8a7a; }
svg text { font-family: inherit; }
.vide { padding: 8px 0; color: var(--lt-doux); }
.leg { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 4px; }
[role="button"]:focus-visible { outline: 2px solid var(--lt-accent); outline-offset: 2px; border-radius: 8px; }
.leg i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 4px; vertical-align: -1px; }
`;

/* ------------------------------------------------------------ base commune */

class CarteLinkyTic extends HTMLElement {
  setConfig(config) {
    this._config = { prefixe: PREFIXE, theme: "linky", ...(config || {}) };
    // Nouvelle configuration (option, préfixe…) : relire les statistiques sans attendre
    this._charge = 0;
    this._suivis = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => this._ouvrir(ev));
      this.shadowRoot.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") this._ouvrir(ev); });
    }
    if (this._hass) this._actualiser?.();
    this._rendre();
  }

  set hass(hass) {
    const ancien = this._hass;
    this._hass = hass;
    this._actualiser?.();
    // Redessiner seulement si une entité affichée a changé, et au moins chaque minute (heure en cours)
    if (ancien && this._suivis?.size && Date.now() - this._rendu < 60 * 1000
      && [...this._suivis].every((e) => ancien.states[e] === hass.states[e])) return;
    this._rendre();
  }

  /** Clic ou touche Entrée / Espace sur un élément lié à une entité : fiche « plus d'infos ». */
  _ouvrir(ev) {
    const el = ev.target.closest?.("[data-ent]");
    if (!el?.dataset.ent) return;
    if (ev.type === "keydown") ev.preventDefault();
    const e = new Event("hass-more-info", { bubbles: true, composed: true });
    e.detail = { entityId: el.dataset.ent };
    this.dispatchEvent(e);
  }

  /** Dessine la carte (méthode _dessiner de chaque carte), en notant les entités lues. */
  _rendre() {
    if (!this.shadowRoot || !this._config) return;
    this._suivis = new Set();
    this._rendu = Date.now();
    this._dessiner();
    for (const el of this.shadowRoot.querySelectorAll("[data-ent]")) {
      if (!el.dataset.ent) continue;
      el.setAttribute("role", "button");
      el.tabIndex = 0;
    }
  }

  /** Entité Linky TIC : préfixe + suffixe (identifiants créés par la découverte MQTT de l'add-on). */
  id(suffixe) {
    const p = this._config.prefixe || PREFIXE;
    let trouve = null;
    for (const d of ["sensor", "binary_sensor"]) {
      const eid = p.replace(/^sensor\./, `${d}.`) + suffixe;
      this._suivis?.add(eid);
      if (!trouve && this._hass?.states[eid]) trouve = eid;
    }
    return trouve || p + suffixe;
  }
  st(suffixe) { return this._hass?.states[this.id(suffixe)]; }
  num(suffixe) { const v = parseFloat(this.st(suffixe)?.state); return Number.isFinite(v) ? v : null; }
  txt(suffixe) { const s = this.st(suffixe)?.state; return s && s !== "unknown" && s !== "unavailable" ? s : null; }
  numEntite(eid) { this._suivis?.add(eid); const v = parseFloat(this._hass?.states[eid]?.state); return Number.isFinite(v) ? v : null; }

  /** Statistiques de Home Assistant ; null si l'appel échoue. */
  async statistiques(ids, debut, periode) {
    if (!this._hass?.callWS || !ids.length) return {};
    try {
      return await this._hass.callWS({ type: "recorder/statistics_during_period", start_time: debut.toISOString(),
        end_time: new Date().toISOString(), statistic_ids: ids, period: periode, types: ["change"] }) || {};
    } catch (e) {
      console.warn("Linky TIC : statistiques indisponibles", e);
      return null;
    }
  }

  enveloppe(contenu) {
    const th = this._config.theme === "ha" ? "th-ha" : "th-linky";
    return `<style>${STYLE}</style><ha-card><div class="c ${th}">${contenu}</div></ha-card>`;
  }

  getCardSize() { return 6; }
  // Tableaux en sections : toute la largeur par défaut, la moitié au minimum, hauteur selon le contenu
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
}

/* ------------------------------------------------------------ carte « Ma journée » */

class LinkyTicJourneeCard extends CarteLinkyTic {
  static getStubConfig() { return { titre: "Ma journée" }; }
  static getConfigForm() {
    return { schema: [
      { name: "titre", selector: { text: {} } },
      { name: "option", selector: { select: { mode: "dropdown", options: [
        { value: "", label: "Lue sur le compteur" }, { value: "TEMPO", label: "Tempo" },
        { value: "HC", label: "Heures creuses (HC/HP)" }, { value: "BASE", label: "Base" }] } } },
      { name: "theme", selector: { select: { mode: "dropdown", options: [
        { value: "linky", label: "Linky TIC (vert, sombre)" }, { value: "ha", label: "Thème de Home Assistant" }] } } },
      { name: "prefixe", selector: { text: {} } },
    ], computeLabel: (s) => ({ titre: "Titre", option: "Option tarifaire", theme: "Thème", prefixe: "Préfixe des entités Linky TIC" })[s.name] };
  }

  option() {
    const lue = optionDe(this.txt("offre_du_compteur")) || optionDe(this.txt("tarif_en_cours"));
    this._optionDevinee = !this._config.option && !lue;
    return this._config.option || lue || "BASE";
  }

  _actualiser() {
    const maintenant = Date.now(), t0 = minuit().getTime();
    if (this._charge && maintenant - this._charge < 5 * 60 * 1000 && this._chargeT0 === t0) return;
    this._charge = maintenant;
    this._chargeT0 = t0;
    const opt = this.option(), series = SERIES[opt];
    // Sept jours : aujourd'hui et hier pour le ruban, toute la semaine pour repérer les heures creuses
    this.statistiques(series.map((s) => `linky_tic:conso_${s.id}`), new Date(t0 - 7 * 86400000), "hour").then((r) => {
      if (!r) {
        this._charge = Date.now() - 4 * 60 * 1000; // nouvel essai dans une minute
        this._heures = { opt, t0, erreur: true };
        this._rendre();
        return;
      }
      const t1 = t0 - 86400000;
      const jour = Array.from({ length: 24 }, () => ({})), veille = Array.from({ length: 24 }, () => ({}));
      const hc = Array(24).fill(false);
      let vu = false;
      for (const s of series) {
        for (const p of r[`linky_tic:conso_${s.id}`] || []) {
          vu = true;
          const d = debutStat(p), t = d.getTime(), v = Number(p.change) || 0, h = d.getHours();
          if (s.hc && v > 0) hc[h] = true;
          const cible = t >= t0 ? jour : t >= t1 ? veille : null;
          if (cible) cible[h][s.id] = (cible[h][s.id] || 0) + v;
        }
      }
      // Une ou deux heures sans consommation entre deux heures creuses sont creuses aussi
      for (const L of [1, 2]) {
        for (let h = 0; h < 24; h++) {
          const trou = Array.from({ length: L }, (_, k) => (h + k) % 24);
          if (hc[(h + 23) % 24] && hc[(h + L) % 24] && trou.every((x) => !hc[x])) for (const x of trou) hc[x] = true;
        }
      }
      this._heures = { opt, t0, jour, veille, hc, vide: !vu };
      this._rendre();
    });
  }

  /** Statistiques horaires d'aujourd'hui prêtes, null sinon (chargement, autre option, veille de minuit…). */
  _heuresPretes(opt) {
    const H = this._heures;
    return H && !H.erreur && !H.vide && H.opt === opt && H.t0 === minuit().getTime() ? H : null;
  }

  /** Nombre d'heures depuis minuit déjà compilées dans les statistiques (la dernière l'est quelques minutes après). */
  _compilees(H) {
    let n = 0;
    for (let h = 0; h < new Date().getHours(); h++) if (Object.keys(H.jour[h]).length) n = h + 1;
    return n;
  }

  _ruban(opt) {
    const series = SERIES[opt], H0 = this._heures;
    if (H0?.opt === opt && H0.t0 === minuit().getTime()) {
      if (H0.erreur) return `<div class="vide">Statistiques horaires indisponibles pour le moment (nouvel essai dans une minute).</div>`;
      if (H0.vide) return `<div class="vide">Aucune statistique horaire <code>linky_tic:conso_…</code> pour cette option tarifaire. Vérifiez l'option <code>publier_statistiques</code> de l'add-on, ou l'option tarifaire de la carte.</div>`;
    }
    const H = this._heuresPretes(opt);
    if (!H) return `<div class="vide">Chargement des statistiques horaires…</div>`;
    const tot = (o) => series.reduce((a, s) => a + (o[s.id] || 0), 0);
    // Heures pas encore dans les statistiques, jusqu'à maintenant : estimées d'après la consommation du jour
    const hNow = new Date().getHours(), n = this._compilees(H);
    const auj = this.num("consommation_aujourd_hui");
    const estim = auj !== null ? Math.max(0, auj - H.jour.reduce((a, o) => a + tot(o), 0)) : 0;
    const estimH = estim / (hNow - n + 1);
    const max = Math.max(0.5, ...H.jour.map(tot), ...H.veille.map(tot), estimH);
    const W = 340, B = 70, l = W / 24, ech = (v) => (v / max) * (B - 6);
    const maint = new Date().getHours() + new Date().getMinutes() / 60;
    let s = `<defs><pattern id="lt-hachure" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="4" fill="var(--lt-accent)" opacity=".6"/></pattern></defs>`;
    // Heures creuses : celles où une série HC a compté de l'énergie dans la semaine
    for (let h = 0; h < 24; h++) if (opt !== "BASE" && H.hc[h]) s += `<rect x="${h * l}" y="0" width="${l}" height="${B}" fill="var(--lt-piste)"/>`;
    for (let h = 0; h < 24; h++) {
      let y = B;
      for (const x of series) {
        const v = H.jour[h][x.id] || 0;
        if (v <= 0) continue;
        const hh = ech(v);
        y -= hh;
        s += `<rect x="${h * l + 1.5}" y="${y}" width="${l - 3}" height="${hh}" rx="2" fill="${x.c}"><title>${h} h – ${h + 1} h · ${x.lib} ${kwh(v)} kWh</title></rect>`;
      }
      const vh = tot(H.veille[h]);
      if (vh > 0) s += `<line x1="${h * l + 2}" x2="${(h + 1) * l - 2}" y1="${B - ech(vh)}" y2="${B - ech(vh)}" stroke="var(--lt-doux)" stroke-width="1.5" stroke-dasharray="3 2"><title>Hier ${h} h · ${kwh(vh)} kWh</title></line>`;
    }
    const enCours = estim >= 0.005;
    if (enCours) {
      const hh = ech(estimH);
      s += `<rect x="${n * l + 1.5}" y="${B - hh}" width="${(hNow - n + 1) * l - 3}" height="${hh}" rx="2" fill="url(#lt-hachure)"><title>${n} h – maintenant · ${kwh(estim)} kWh (estimation, pas encore dans les statistiques)</title></rect>`;
    }
    s += `<line x1="${maint * l}" x2="${maint * l}" y1="0" y2="${B + 2}" stroke="var(--lt-texte)" stroke-width="1.5" stroke-dasharray="3 2"/>`;
    for (const h of [0, 6, 12, 18, 24]) s += `<text x="${Math.min(W - 8, Math.max(8, h * l))}" y="${B + 14}" text-anchor="middle" style="font-size:11px;fill:var(--lt-doux)">${h} h</text>`;
    const present = series.filter((x) => H.jour.some((o) => (o[x.id] || 0) > 0));
    return `<svg viewBox="0 0 ${W} ${B + 18}" width="100%" style="display:block;margin:12px 0 2px" role="img" aria-label="Consommation heure par heure aujourd'hui">${s}</svg>
      <div class="leg doux">${present.map((x) => `<span><i style="background:${x.c}"></i>${x.lib}</span>`).join("")}${enCours ? `<span><i style="background:repeating-linear-gradient(45deg,var(--lt-accent) 0 1.5px,transparent 1.5px 3px)"></i>En cours (estim.)</span>` : ""}<span data-ent="${this.id("consommation_hier")}" style="cursor:pointer"><svg width="16" height="9" style="vertical-align:-1px;margin-right:4px"><line x1="0" y1="5" x2="16" y2="5" stroke="var(--lt-doux)" stroke-width="1.5" stroke-dasharray="3 2"/></svg>Hier : ${opt !== "BASE" && this.num("consommation_hier_hc") !== null && this.num("consommation_hier_hp") !== null
        ? `HC ${kwh(this.num("consommation_hier_hc"))} + HP ${kwh(this.num("consommation_hier_hp"))} = ` : ""}${kwh(this.num("consommation_hier"))} kWh${this.num("cout_hier") !== null ? ` · ${eur(this.num("cout_hier"))}` : ""}</span></div>`;
  }

  _comparaison(opt) {
    const H = this._heuresPretes(opt);
    if (!H) return "";
    // Même plage les deux jours : seulement les heures d'aujourd'hui déjà dans les statistiques
    const n = this._compilees(H);
    const somme = (arr) => arr.slice(0, n).reduce((a, o) => a + Object.values(o).reduce((x, y) => x + y, 0), 0);
    const a = somme(H.jour), b = somme(H.veille);
    if (!n || !b || !a) return "";
    const p = Math.round(((a - b) / b) * 100);
    return ` · <span class="${p <= 0 ? "bon" : "mauvais"}">${p > 0 ? "+" : ""}${p} % vs hier de 0 h à ${n} h</span>`;
  }

  _dessiner() {
    if (!this._hass) { this.shadowRoot.innerHTML = this.enveloppe(`<div class="vide">Linky TIC…</div>`); return; }
    if (!this.st("consommation_aujourd_hui")) {
      this.shadowRoot.innerHTML = this.enveloppe(`<div class="ent"><div class="marque"><img src="${LOGO}" alt=""><div class="titre">${esc(this._config.titre || "Ma journée")}</div></div></div>
        <div class="vide">Entités de Linky TIC introuvables (<code>${esc(this.id("consommation_aujourd_hui"))}</code>). Activez l'export MQTT avec découverte dans l'add-on, ou indiquez le préfixe des entités.</div>`);
      return;
    }
    const opt = this.option();
    const tarif = this.txt("tarif_en_cours"), prix = this.num("prix_du_kwh_en_cours");
    const coulT = /ROUGE/i.test(tarif || "") ? COULEURS_TEMPO.ROUGE : /BLANC/i.test(tarif || "") ? COULEURS_TEMPO.BLANC : COULEURS_TEMPO.BLEU;
    const pTarif = opt === "BASE" ? "Base" : tarif ? (opt === "TEMPO" ? tarif.replace(/\b(\w)(\w*)$/, (m, a, b) => a + b.toLowerCase()) : (/HC|CREUSE/i.test(tarif) ? "Heures creuses" : "Heures pleines")) : "—";
    const styleTarif = opt === "TEMPO" ? `background:${coulT.fond};color:${coulT.texte}` : "background:var(--lt-tuile);color:var(--lt-texte)";
    const va = this.num("puissance_apparente"), kva = this.num("puissance_souscrite");
    const hc = this.num("consommation_aujourd_hui_hc"), hp = this.num("consommation_aujourd_hui_hp");
    const pc = hc !== null && hp !== null && hc + hp > 0 ? (hc / (hc + hp)) * 100 : null;
    const pill = (c) => { const x = COULEURS_TEMPO[String(c || "").toUpperCase()]; return x ? `<span class="pill" style="background:${x.fond};color:${x.texte}">${x.lib}</span>` : `<span class="doux">non annoncée</span>`; };
    const statut = this.txt("mensualite_statut"), ecart = this.num("ecart_avec_la_mensualite");
    const pic = this.num("puissance_max_aujourd_hui");
    const html = `
      <div class="ent">
        <div class="marque"><img src="${LOGO}" alt=""><div><div class="titre">${esc(this._config.titre || "Ma journée")}</div><div class="sous">${opt === "TEMPO" ? "Option Tempo" : opt === "HC" ? "Heures creuses" : "Option base"}${this._optionDevinee ? " (option non lue sur le compteur)" : ""}</div></div></div>
        <div style="text-align:right" data-ent="${this.id("puissance_apparente")}"><div style="font-size:18px;font-weight:500">${va !== null ? `${nf(va, 0)} VA` : "—"}</div>
          <span class="pill" style="${styleTarif}" data-ent="${this.id("prix_du_kwh_en_cours")}">${esc(pTarif)}${prix !== null ? ` · ${nf(prix, 4)} €` : ""}</span></div>
      </div>
      <div data-ent="${this.id("consommation_aujourd_hui")}" style="cursor:pointer">
        <div class="doux">Aujourd'hui, depuis minuit</div>
        <div class="grand">${kwh(this.num("consommation_aujourd_hui"))} <small>kWh</small></div>
        <div>${eur(this.num("cout_aujourd_hui"))}${this._comparaison(opt)}</div>
      </div>
      ${this._ruban(opt)}
      ${opt !== "BASE" && pc !== null ? `<div style="margin-top:10px"><div class="ligne doux"><span>Heures creuses <b style="color:var(--lt-texte);font-weight:500">${kwh(hc)} kWh</b></span><span>Heures pleines <b style="color:var(--lt-texte);font-weight:500">${kwh(hp)} kWh</b></span></div>
        <div class="barre"><div style="width:${pc}%;background:#4a8fd8"></div><div style="flex:1;background:#e0823d"></div></div></div>` : ""}
      ${opt === "TEMPO" ? `<div class="tuiles" style="grid-template-columns:1fr 1fr 1.4fr">
        <div class="tuile" data-ent="${this.id("couleur_tempo_aujourd_hui")}"><div class="doux">Aujourd'hui</div>${pill(this.txt("couleur_tempo_aujourd_hui"))}</div>
        <div class="tuile" data-ent="${this.id("couleur_tempo_demain")}"><div class="doux">Demain</div>${pill(this.txt("couleur_tempo_demain"))}</div>
        <div class="tuile" data-ent="${this.id("jours_rouges_restants")}"><div class="doux">Jours restants</div><div style="font-size:12px;margin-top:3px"><span style="color:var(--lt-bleu-t)">${nf(this.num("jours_bleus_restants"), 0)} bleus</span> · <span style="color:var(--lt-blanc-t)">${nf(this.num("jours_blancs_restants"), 0)} blancs</span> · <span style="color:var(--lt-rouge-t)">${nf(this.num("jours_rouges_restants"), 0)} rouges</span></div></div>
      </div>` : ""}
      <div class="tuiles">
        <div class="tuile" data-ent="${this.id("consommation_ce_mois")}"><div class="doux">Ce mois</div><b>${kwh(this.num("consommation_ce_mois"))} kWh</b><div class="doux">${eur(this.num("cout_ce_mois"))}</div></div>
        <div class="tuile" data-ent="${this.id("mensualite_statut")}"><div class="doux">Mensualité</div><b class="${statut === "Dépassement" ? "mauvais" : "bon"}">${esc(statut || "—")}</b><div class="doux">${ecart === null ? "à renseigner" : ecart === 0 ? "pile la mensualité" : `${eur(Math.abs(ecart))} ${ecart < 0 ? "au-dessus" : "en dessous"} de la mensualité`}</div></div>
        <div class="tuile" data-ent="${this.id("puissance_max_aujourd_hui")}"><div class="doux">Pic du jour</div><b>${pic !== null ? `${nf(pic / 1000, 2)} kVA` : "—"}</b><div class="doux">${pic !== null && kva ? `${Math.round((pic / 1000 / kva) * 100)} % de ${nf(kva, 0)} kVA` : ""}</div></div>
      </div>`;
    this.shadowRoot.innerHTML = this.enveloppe(html);
  }
}

/* ------------------------------------------------------------ carte « Tirelire solaire » */

class LinkyTicSolaireCard extends CarteLinkyTic {
  static getStubConfig() { return { titre: "Tirelire solaire" }; }
  static getConfigForm() {
    return { schema: [
      { name: "titre", selector: { text: {} } },
      { name: "production_entity", selector: { entity: { domain: "sensor", device_class: "energy" } } },
      { name: "puissance_entity", selector: { entity: { domain: "sensor", device_class: "power" } } },
      { name: "cout_installation", selector: { number: { min: 0, step: 10, mode: "box", unit_of_measurement: "€" } } },
      { name: "mise_en_service", selector: { date: {} } },
      { name: "theme", selector: { select: { mode: "dropdown", options: [
        { value: "linky", label: "Linky TIC (vert, sombre)" }, { value: "ha", label: "Thème de Home Assistant" }] } } },
      { name: "prefixe", selector: { text: {} } },
    ], computeLabel: (s) => ({
      titre: "Titre", production_entity: "Production totale de l'onduleur (kWh, facultatif)",
      puissance_entity: "Puissance produite en direct (W, facultatif)", cout_installation: "Coût de l'installation (facultatif)",
      mise_en_service: "Mise en service de l'installation", theme: "Thème", prefixe: "Préfixe des entités Linky TIC" })[s.name] };
  }

  _actualiser() {
    const maintenant = Date.now();
    // Puissance injectée en direct, déduite de la montée de l'index d'injection
    const idx = this.st("index_injection");
    if (idx) {
      const v = parseFloat(idx.state), t = Date.parse(idx.last_changed);
      if (Number.isFinite(v) && this._dernierIndex && v > this._dernierIndex.v && t > this._dernierIndex.t) {
        this._injectionKw = { kw: ((v - this._dernierIndex.v) / ((t - this._dernierIndex.t) / 3600000)), t };
      }
      if (Number.isFinite(v) && (!this._dernierIndex || t !== this._dernierIndex.t)) this._dernierIndex = { v, t };
    }
    if (this._charge && maintenant - this._charge < 10 * 60 * 1000) return;
    this._charge = maintenant;
    const ids = [this.id("index_injection")];
    if (this._config.production_entity) ids.push(this._config.production_entity);
    const debut = new Date(minuit().getTime() - 400 * 86400000);
    const ms = this._config.mise_en_service ? new Date(this._config.mise_en_service) : null;
    Promise.all([
      this.statistiques(ids, debut, "day"),
      this.statistiques(ids, minuit(), "hour"),
      ms && ms < debut ? this.statistiques(ids, ms, "month") : Promise.resolve(null),
    ]).then(([jours, heures, mois]) => {
      if (!jours) {
        this._charge = Date.now() - 9 * 60 * 1000; // nouvel essai dans une minute
        this._stats = { erreur: true };
        this._rendre();
        return;
      }
      const parJour = (id) => { const m = {}; for (const p of jours[id] || []) m[jourIso(debutStat(p))] = (m[jourIso(debutStat(p))] || 0) + (Number(p.change) || 0); return m; };
      const total = (r, id, depuis) => (r?.[id] || []).filter((p) => !depuis || debutStat(p) >= depuis).reduce((a, p) => a + (Number(p.change) || 0), 0);
      this._stats = {
        injection: parJour(ids[0]),
        production: this._config.production_entity ? parJour(this._config.production_entity) : null,
        injAujourdhui: total(heures, ids[0]),
        prodAujourdhui: this._config.production_entity ? total(heures, this._config.production_entity) : null,
        depuisMes: ms ? (mois ? { inj: total(mois, ids[0], ms), prod: this._config.production_entity ? total(mois, this._config.production_entity, ms) : null }
          : { inj: total(jours, ids[0], ms), prod: this._config.production_entity ? total(jours, this._config.production_entity, ms) : null }) : null,
      };
      this._rendre();
    });
  }

  _bocal(remplissage, repere) {
    const h = 120, haut = 22 + (1 - remplissage) * h, rep = repere === null ? null : 22 + (1 - repere) * h;
    return `<svg viewBox="0 0 110 152" width="104" style="flex:none" aria-hidden="true">
      <rect x="22" y="4" width="66" height="12" rx="4" fill="none" stroke="var(--lt-doux)" stroke-width="2"/>
      <clipPath id="bocal"><path d="M18 20 h74 a10 10 0 0 1 10 10 v100 a12 12 0 0 1 -12 12 h-70 a12 12 0 0 1 -12 -12 v-100 a10 10 0 0 1 10 -10 z"/></clipPath>
      <g clip-path="url(#bocal)"><rect x="0" y="${haut}" width="110" height="${h + 40}" fill="#c9942a"/><rect x="0" y="${haut}" width="110" height="10" fill="#e0b84a"/>
        ${remplissage > 0.08 ? `<circle cx="40" cy="${Math.min(130, haut + 26)}" r="7" fill="#f5c542"/><circle cx="64" cy="${Math.min(134, haut + 40)}" r="7" fill="#f5c542"/><circle cx="54" cy="${Math.min(126, haut + 16)}" r="6" fill="#f5c542"/>` : ""}</g>
      <path d="M18 20 h74 a10 10 0 0 1 10 10 v100 a12 12 0 0 1 -12 12 h-70 a12 12 0 0 1 -12 -12 v-100 a10 10 0 0 1 10 -10 z" fill="none" stroke="var(--lt-doux)" stroke-width="2"/>
      ${rep !== null ? `<line x1="6" y1="${rep}" x2="104" y2="${rep}" stroke="#f5d97a" stroke-width="1.5" stroke-dasharray="4 3"/><text x="55" y="${Math.max(12, rep - 4)}" text-anchor="middle" style="font-size:10px;fill:#f5d97a">l'an dernier</text>` : ""}
    </svg>`;
  }

  _calendrier(inj) {
    const fin = minuit(), cases = [];
    const debut = new Date(fin.getTime() - 364 * 86400000);
    const lundi = new Date(debut.getTime() - ((debut.getDay() + 6) % 7) * 86400000);
    const valeurs = Object.values(inj).filter((v) => v > 0).sort((a, b) => a - b);
    const q = (p) => valeurs.length ? valeurs[Math.min(valeurs.length - 1, Math.floor(p * valeurs.length))] : 1;
    const seuils = [q(0.25), q(0.5), q(0.75)];
    const teinte = (v) => v === undefined ? "transparent" : v <= 0.05 ? "var(--lt-piste)" : v < seuils[0] ? "#5a4a1c" : v < seuils[1] ? "#9a7424" : v < seuils[2] ? "#d9a332" : "#f5c542";
    for (let d = new Date(lundi); d <= fin; d = new Date(d.getTime() + 86400000)) {
      const k = jourIso(d), v = d < debut ? undefined : inj[k] ?? 0;
      cases.push(`<div title="${d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long" })} · ${kwh(v ?? 0)} kWh" style="width:100%;aspect-ratio:1;border-radius:2px;background:${teinte(v)}"></div>`);
    }
    const semaines = Math.ceil(cases.length / 7);
    return `<div style="display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,1fr);grid-template-columns:repeat(${semaines},1fr);gap:2px">${cases.join("")}</div>`;
  }

  _dessiner() {
    const titre = esc(this._config.titre || "Tirelire solaire");
    const tete = (droite = "") => `<div class="ent"><div class="marque"><img src="${LOGO}" alt=""><div><div class="titre">${titre}</div><div class="sous">Production injectée et rachat EDF OA</div></div></div>${droite}</div>`;
    if (!this._hass) { this.shadowRoot.innerHTML = this.enveloppe(`<div class="vide">Linky TIC…</div>`); return; }
    if (!this.st("index_injection") && !this.st("production_injectee_aujourd_hui")) {
      this.shadowRoot.innerHTML = this.enveloppe(`${tete()}<div class="vide">Aucune production injectée : le compteur ne publie pas d'index d'injection (EAIT),
        ou l'export MQTT avec découverte de Linky TIC n'est pas activé. Avec des panneaux solaires en vente du surplus, reliez l'index d'injection dans l'add-on (option <code>entite_eait</code>).</div>`);
      return;
    }
    const S = this._stats, c = this._config;
    const tarif = this.num("tarif_de_rachat");
    const revenuAn = this.num("revenu_de_la_production_annee_de_contrat"), injAn = this.num("production_injectee_annee_de_contrat");
    const attr = this.st("production_injectee_aujourd_hui")?.attributes || {};
    const debutAnnee = attr.annee_debut ? new Date(attr.annee_debut + "T00:00:00") : new Date(new Date().getFullYear(), 0, 1);
    // L'an dernier : même période de l'année de contrat précédente, et toute l'année précédente
    let dejaAn = null, toutAn = null;
    if (S?.injection) {
      const ilya = (d) => new Date(d.getFullYear() - 1, d.getMonth(), d.getDate());
      const debutPrec = ilya(debutAnnee), aujPrec = ilya(minuit());
      const premier = Object.keys(S.injection).sort()[0];
      dejaAn = 0; toutAn = 0;
      // Comparaison seulement si les statistiques couvrent toute l'année de contrat précédente
      if (premier && new Date(premier + "T00:00:00") <= debutPrec) {
        for (const [k, v] of Object.entries(S.injection)) {
          const d = new Date(k + "T00:00:00");
          if (d >= debutPrec && d < debutAnnee) { toutAn += v; if (d <= aujPrec) dejaAn += v; }
        }
      }
      if (!toutAn) { dejaAn = null; toutAn = null; }
    }
    const remplissage = toutAn ? Math.min(1, (injAn || 0) / toutAn) : Math.min(1, (Date.now() - debutAnnee) / (365 * 86400000));
    const repere = toutAn ? Math.min(1, dejaAn / toutAn) : null;
    const avance = dejaAn !== null && injAn !== null ? injAn - dejaAn : null;
    // Prix moyen payé : coût / consommation de l'année (valeur de l'autoconsommation)
    const prixMoyen = (this.num("cout_cette_annee") && this.num("consommation_cette_annee")) ? this.num("cout_cette_annee") / this.num("consommation_cette_annee") : this.num("prix_du_kwh_en_cours");
    const prodJ = S?.prodAujourdhui, injJ = S?.injAujourdhui;
    const auto = prodJ !== null && prodJ !== undefined && injJ !== null ? Math.max(0, prodJ - injJ) : null;
    let direct = "";
    if (c.puissance_entity && this.numEntite(c.puissance_entity) !== null) direct = `En direct : ${nf(this.numEntite(c.puissance_entity) / 1000, 2)} kW produits`;
    else if (this._injectionKw && Date.now() - this._injectionKw.t < 15 * 60 * 1000) direct = `En direct : ${nf(this._injectionKw.kw, 2)} kW injectés`;
    let amort = "";
    if (c.cout_installation && S?.depuisMes) {
      const gain = (S.depuisMes.inj || 0) * (tarif || 0) + (S.depuisMes.prod !== null ? Math.max(0, S.depuisMes.prod - (S.depuisMes.inj || 0)) * (prixMoyen || 0) : 0);
      const p = Math.min(100, (gain / c.cout_installation) * 100);
      const jours = c.mise_en_service ? (Date.now() - new Date(c.mise_en_service)) / 86400000 : 0;
      const restant = gain > 0 && jours > 30 ? ((c.cout_installation - gain) / (gain / jours)) : null;
      const date = restant !== null && restant > 0 ? new Date(Date.now() + restant * 86400000).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }) : null;
      amort = `<div style="margin-top:12px"><div class="ligne doux"><span>Amortissement de l'installation (estimé)</span><span><b style="color:var(--lt-texte);font-weight:500">${nf(p, 0)} %</b> · ${eur(gain)} / ${eur(c.cout_installation)}</span></div>
        <div class="barre"><div style="width:${p}%;background:var(--lt-accent)"></div></div>
        <div class="doux" style="margin-top:4px">${p >= 100 ? "Installation rentabilisée" : date ? `Rentabilisée vers ${date} au rythme actuel` : "Pas encore assez de recul pour une date"}</div></div>`;
    }
    const tuiles = [];
    if (auto !== null) tuiles.push(`<div class="tuile" data-ent="${esc(c.production_entity)}"><div class="doux">Produit aujourd'hui</div><b>${kwh(prodJ)} kWh</b><div class="doux">onduleur</div></div>`,
      `<div class="tuile"><div class="doux">Autoconsommé</div><b>${kwh(auto)} kWh</b><div class="doux">${prodJ > 0 ? `${Math.round((auto / prodJ) * 100)} %` : ""}${prixMoyen ? ` · ${eur(auto * prixMoyen)}` : ""}</div></div>`);
    else tuiles.push(`<div class="tuile" data-ent="${this.id("production_injectee_hier")}"><div class="doux">Hier</div><b>${kwh(this.num("production_injectee_hier"))} kWh</b><div class="doux">${tarif ? eur((this.num("production_injectee_hier") || 0) * tarif) : ""}</div></div>`,
      `<div class="tuile" data-ent="${this.id("production_injectee_ce_mois")}"><div class="doux">Ce mois</div><b>${kwh(this.num("production_injectee_ce_mois"))} kWh</b><div class="doux">${eur(this.num("revenu_de_la_production_ce_mois"))}</div></div>`);
    tuiles.push(`<div class="tuile" data-ent="${this.id("production_injectee_aujourd_hui")}"><div class="doux">Injecté aujourd'hui</div><b>${kwh(this.num("production_injectee_aujourd_hui"))} kWh</b><div class="doux">${tarif ? eur((this.num("production_injectee_aujourd_hui") || 0) * tarif) : ""}</div></div>`);
    const html = `${tete(direct ? `<span class="pill" style="background:rgba(245,197,66,.16);color:#f5d97a">${esc(direct)}</span>` : "")}
      <div style="display:flex;gap:14px;align-items:center">
        ${this._bocal(remplissage, repere)}
        <div style="flex:1;min-width:0" data-ent="${this.id("revenu_de_la_production_annee_de_contrat")}">
          <div class="doux">Rachat sur l'année de contrat (depuis le ${debutAnnee.toLocaleDateString("fr-FR")})</div>
          <div class="grand">${eur(revenuAn)}</div>
          <div class="doux">${kwh(injAn)} kWh injectés</div>
          <div class="doux" data-ent="${this.id("production_injectee_hier")}" style="cursor:pointer">Hier : ${kwh(this.num("production_injectee_hier"))} kWh injectés${tarif !== null && this.num("production_injectee_hier") !== null ? ` · ${eur(this.num("production_injectee_hier") * tarif)}` : ""}</div>
          ${avance !== null ? `<div class="${avance >= 0 ? "bon" : "mauvais"}" style="margin-top:4px">${avance >= 0 ? "+" : ""}${kwh(avance)} kWh par rapport à l'an dernier à la même date</div>` : ""}
        </div>
      </div>
      <div class="tuiles">${tuiles.join("")}</div>
      ${amort}
      <div class="ligne doux" style="margin:12px 0 6px"><span>365 jours d'injection</span><span>moins <i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#5a4a1c"></i> <i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#d9a332"></i> <i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#f5c542"></i> plus</span></div>
      ${S?.injection ? this._calendrier(S.injection) : `<div class="vide">${S?.erreur ? "Statistiques indisponibles pour le moment (nouvel essai dans une minute)." : "Chargement des statistiques…"}</div>`}
      <div class="ligne doux" style="margin-top:8px"><span data-ent="${this.id("tarif_de_rachat")}" style="cursor:pointer">Tarif de rachat : ${tarif !== null ? `${nf(tarif, 4)} €/kWh` : "à saisir dans Linky TIC"}</span><span>v${CARD_VERSION}</span></div>`;
    this.shadowRoot.innerHTML = this.enveloppe(html);
  }
}

/* ------------------------------------------------------------ enregistrement */

const CARTES = [
  ["linky-tic-journee-card", LinkyTicJourneeCard, "Linky TIC · Ma journée", "La journée en cours heure par heure, tarif et prix en cours, HC/HP, couleurs Tempo, mois et mensualité (Tempo, heures creuses ou base)."],
  ["linky-tic-solaire-card", LinkyTicSolaireCard, "Linky TIC · Tirelire solaire", "Production injectée et rachat EDF OA : année de contrat, autoconsommation, amortissement et calendrier de 365 jours."],
];
window.customCards = window.customCards || [];
for (const [type, classe, nom, description] of CARTES) {
  if (!customElements.get(type)) customElements.define(type, classe);
  if (!window.customCards.some((c) => c.type === type)) {
    window.customCards.push({ type, name: nom, description, preview: true, documentationURL: "https://github.com/Marlboro62/linky-tic-cards" });
  }
}
console.info(`%c LINKY-TIC-CARDS %c ${CARD_VERSION} `, "color:#0b0b0b;background:#7ee083;font-weight:700", "color:#7ee083;background:#131815");
})();
