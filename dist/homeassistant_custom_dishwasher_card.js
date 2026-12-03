// x-release-please-start-version
const VERSION = "0.6.9";
// Brand logos shipped with the card, chosen by the device's manufacturer (logo: none hides it, logo: <url> overrides).
const BRAND_LOGOS = {
  bosch: "data:image/webp;base64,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",
};
// x-release-please-end

const SUFFIXES = {
  connectivity: ["_connectivity", "_connection"],
  remoteStart: ["_remote_start", "_remote_start_allowed"],
  door: ["_door"],
  operation: ["_operation_state"],
  finish: ["_program_finish_time", "_expected_finish_time"],
  remainingTime: ["_remaining_program_time"],
  progress: ["_program_progress"],
  activeProgram: ["_active_program"],
  selectedProgram: ["_selected_program"],
  delay: ["_start_in_relative", "_start_in"],
  halfLoad: ["_half_load"],
  hygiene: ["_hygiene", "_hygiene_plus"],
  intensiveZone: ["_intensive_zone"],
  power: ["_power"],
  silence: ["_silence", "_silence_on_demand"],
  varioSpeed: ["_vario_speed_plus", "_vario_speed", "_speed_on_demand"],
  extraDry: ["_extra_dry_option", "_extra_dry"],
  stop: ["_stop_program", "_abort"],
  start: ["button:_start"],
  salt: ["sensor:_salt", "binary_sensor:_salt"],
  rinseAid: ["sensor:_rinse_aid", "binary_sensor:_rinse_aid"],
  machineCareRemainingRuns: ["_machinecare_remaining_runs"],
  machineCare: ["_machine_care"],
  smartFilter: ["_smart_filter_cleaning"],
  machineCareFilter: ["_machinecare_and_filter"],
  checkFilter: ["_check_filter_system"],
  heaterCalcified: ["_water_heater_calcified"],
  waterForecast: ["sensor:_water_forecast"],
  energyForecast: ["sensor:_energy_forecast"],
  startCount: ["sensor:_start_count"],
};

// Home Connect Local names some entities alike (Extra Dry as a device setting and as a programme
// option); its translation key tells them apart and wins over the entity id.
const TRANSLATION_KEYS = {
  extraDry: ["switch_extra_dry_option"],
  silence: ["switch_silence_on_demand"],
  varioSpeed: ["switch_speed_on_demand", "switch_vario_speed_plus"],
  intensiveZone: ["switch_intensive_zone"],
  hygiene: ["switch_hygiene_plus"],
  halfLoad: ["switch_half_load"],
};

const DEFAULT_PROGRAMS = {
  favorite_001: "Favorite",
  dishcare_dishwasher_program_auto2: "Auto",
  dishcare_dishwasher_program_eco50: "Eco 50°",
  dishcare_dishwasher_program_intensiv70: "Intensive 70°",
  dishcare_dishwasher_program_machinecare: "Machine Care",
  dishcare_dishwasher_program_prerinse: "Pre Rinse",
  dishcare_dishwasher_program_quick65: "Quick 65°",

  // Legacy Home Connect identifiers.
  dishcare_dishwasher_program_auto_2: "Auto",
  dishcare_dishwasher_program_eco_50: "Eco 50°",
  dishcare_dishwasher_program_intensiv_70: "Intensive 70°",
  dishcare_dishwasher_program_machine_care: "Machine Care",
  dishcare_dishwasher_program_pre_rinse: "Pre Rinse",
  dishcare_dishwasher_program_quick_45: "Quick 45°",
  dishcare_dishwasher_program_quick_65: "Quick 65°",
};

const TEXT = {
  de: {
    loading: "Geschirrspüler wird geladen …",
    missing: "Keine Home-Connect-Entitäten gefunden.",
    online: "Online",
    offline: "Offline",
    remote: "Fernstart",
    noRemote: "Kein Fernstart",
    open: "Tür offen",
    closed: "Tür geschlossen",
    locked: "Verriegelt",
    progress: "Fortschritt",
    finish: "Fertig",
    program: "Programm",
    delay: "Startverzögerung",
    options: "Optionen",
    now: "Jetzt",
    active: "Aktiv",
    off: "Aus",
    powerOn: "Einschalten",
    start: "Starten",
    stop: "Programm stoppen",
    confirm: "Laufendes Programm wirklich stoppen?",
    noProgram: "Kein Programm gewählt",
    inactive: "Inaktiv",
    ready: "Bereit",
    delayedstart: "Start geplant",
    run: "Läuft",
    pause: "Pausiert",
    actionrequired: "Eingriff erforderlich",
    finished: "Fertig",
    error: "Fehler",
    aborting: "Wird abgebrochen",
    unknown: "Status unbekannt",
    intensiveZone: "Intensivzone",
    varioSpeed: "VarioSpeed+",
    hygiene: "Hygiene+",
    halfLoad: "Halbe Beladung",
    silence: "Silence on Demand",
    atStart: "beim Start",
    armHint: "Nur während eines Programms verfügbar – wird beim Start eingeschaltet",
    extraDry: "Extra Dry",
    maintenance: "Wartung",
    remaining: "Restzeit",
    elapsed: "Läuft seit",
    total: "Gesamt",
    runsLeft: "Noch {n} Spülgänge",
    filter: "Filter",
    refillSoon: "Bald nachfüllen",
    refillNeeded: "Nachfüllen",
    ok: "OK",
    cleanFilter: "Filter reinigen",
    maintenanceNeeded: "Wartung erforderlich",
    needAttention: "brauchen Aufmerksamkeit",
    allOk: "Alles OK",
    checkFilter: "Filter prüfen",
    descale: "Entkalken",
    salt: "Salz",
    rinseAid: "Klarspüler",
    water: "Wasser",
    energy: "Energie",
    runs: "Starts",
    smartFilter: "Smart Filter",
    machineCare: "Machine Care",
    machineCareFilter: "Machine Care & Filter",
    waterHeater: "Wassererhitzer",
  },
  en: {
    loading: "Loading dishwasher …",
    missing: "No Home Connect entities found.",
    online: "Online",
    offline: "Offline",
    remote: "Remote start",
    noRemote: "No remote start",
    open: "Door open",
    closed: "Door closed",
    locked: "Locked",
    progress: "Progress",
    finish: "Finish",
    program: "Program",
    delay: "Start delay",
    options: "Options",
    now: "Now",
    active: "Active",
    off: "Off",
    powerOn: "Power on",
    start: "Start",
    stop: "Stop program",
    confirm: "Really stop the running program?",
    noProgram: "No program selected",
    inactive: "Inactive",
    ready: "Ready",
    delayedstart: "Scheduled",
    run: "Running",
    pause: "Paused",
    actionrequired: "Action required",
    finished: "Finished",
    error: "Error",
    aborting: "Aborting",
    unknown: "Unknown state",
    intensiveZone: "Intensive zone",
    varioSpeed: "VarioSpeed+",
    hygiene: "Hygiene+",
    halfLoad: "Half load",
    silence: "Silence on demand",
    atStart: "at start",
    armHint: "Only available while a programme runs – switched on when it starts",
    extraDry: "Extra Dry",
    maintenance: "Maintenance",
    remaining: "Remaining",
    elapsed: "Running for",
    total: "Total",
    runsLeft: "{n} runs left",
    filter: "Filter",
    refillSoon: "Refill soon",
    refillNeeded: "Refill needed",
    ok: "OK",
    cleanFilter: "Clean filter",
    maintenanceNeeded: "Maintenance needed",
    needAttention: "need attention",
    allOk: "All OK",
    checkFilter: "Check filter",
    descale: "Descaling needed",
    salt: "Salt",
    rinseAid: "Rinse Aid",
    water: "Water",
    energy: "Energy",
    runs: "Runs",
    smartFilter: "Smart Filter",
    machineCare: "Machine Care",
    machineCareFilter: "Machine Care & Filter",
    waterHeater: "Water Heater",
  },
};

class DishwasherCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = null;
    this._hass = null;
    this._entities = null;
    this._discovering = false;
    this._signature = "";
  }

  connectedCallback() {
    this._tick = setInterval(() => this._updateCountdown(), 15000);
  }

  disconnectedCallback() {
    clearInterval(this._tick);
    this._tick = undefined;
  }

  /** Seconds left: while a programme runs, counted down from the last remaining-time update. */
  _countdownSeconds() {
    const seconds = this._durationSeconds("remainingTime");
    if (seconds === null || seconds < 0) return null;
    if (this._operation() !== "run") return seconds;
    const updated = new Date(this._state("remainingTime")?.last_updated || this._state("remainingTime")?.last_changed || 0).getTime();
    const passed = Number.isFinite(updated) && updated > 0 ? Math.max(0, (Date.now() - updated) / 1000) : 0;
    return Math.max(0, seconds - passed);
  }

  _clock(seconds) {
    if (seconds === null) return "—";
    const minutes = Math.ceil(seconds / 60);
    return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
  }

  _updateCountdown() {
    const element = this.shadowRoot?.querySelector(".ring .clock");
    if (element) element.textContent = this._clock(this._countdownSeconds());
  }

  static getConfigElement() {
    return document.createElement("dishwasher-card-editor");
  }

  static getStubConfig() {
    return { type: "custom:dishwasher-card", device_id: "", title: "Geschirrspüler" };
  }

  setConfig(config) {
    if (!config?.device_id && !config?.entities) {
      throw new Error("dishwasher-card requires device_id or entities");
    }
    this._config = {
      title: "Geschirrspüler",
      show_program: true,
      show_delay: true,
      show_options: true,
      show_maintenance: false,
      icon_position: "left",
      ...config,
    };
    // Entities set by hand override the ones found on the device; without a device they are used as they are.
    this._overrides = config.entities ? { ...config.entities } : {};
    this._entities = config.device_id ? null : { ...this._overrides };
    this._discovering = false;
    this._signature = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    // Opened lists follow Home Assistant's dark/light mode, whatever the theme defines.
    this.style.setProperty("--dw-scheme", hass?.themes?.darkMode ? "dark" : "light");
    if (!this._entities && !this._discovering && this._config?.device_id) {
      void this._discover();
    }
    const signature = this._stateSignature();
    if (signature !== this._signature) {
      this._signature = signature;
      this._render();
    }
  }

  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 5, min_rows: 4 }; }

  get _language() {
    const language = this._hass?.locale?.language || this._hass?.language || "de";
    return String(language).toLowerCase().startsWith("de") ? "de" : "en";
  }

  get _text() { return TEXT[this._language]; }

  async _discover() {
    this._discovering = true;
    this._render();
    try {
      // Home Assistant already gave the page this list (hass.entities); it is fetched only when the page doesn't have it yet.
      const shown = Object.values(this._hass.entities || {});
      const result = shown.length ? shown : await this._hass.callWS({ type: "config/entity_registry/list_for_display" });
      const registry = Array.isArray(result) ? result : result?.entities || [];
      const entries = registry
        .filter((entry) => {
          const device = entry.di || entry.device_id;
          const platform = entry.pl || entry.platform;
          return device === this._config.device_id &&
            (!platform || ["home_connect", "homeconnect_ws"].includes(platform));
        });
      const ids = entries.map((entry) => entry.ei || entry.entity_id).filter(Boolean);

      this._entities = {};
      for (const [key, suffixes] of Object.entries(SUFFIXES)) {
        // "domain:_suffix" also requires the domain, so "button:_start" never matches "…_remote_start".
        const matches = (candidate, suffix) => {
          const [domain, end] = suffix.includes(":") ? suffix.split(":") : [null, suffix];
          return candidate.endsWith(end) && (!domain || candidate.startsWith(`${domain}.`));
        };
        const byKey = entries.find((entry) => (TRANSLATION_KEYS[key] || []).includes(entry.tk || entry.translation_key));
        const id = (byKey && (byKey.ei || byKey.entity_id)) || ids.find((candidate) => suffixes.some((suffix) => matches(candidate, suffix)));
        if (id) this._entities[key] = id;
      }
      Object.assign(this._entities, this._overrides);
    } catch (error) {
      console.error("dishwasher-card discovery failed", error);
      this._entities = { ...this._overrides };
    } finally {
      this._discovering = false;
      this._signature = "";
      this._render();
    }
  }

  _stateSignature() {
    if (!this._hass || !this._entities) return "";
    const relevant = {};
    for (const [key, id] of Object.entries(this._entities)) {
      const state = this._hass.states[id];
      relevant[key] = state ? [state.state, state.attributes?.options] : null;
    }
    if (this._entities.remainingTime && ["run", "pause"].includes(this._operation())) relevant.minute = Math.floor(Date.now() / 60000);
    return JSON.stringify(relevant);
  }

  _state(key) {
    const id = this._entities?.[key];
    return id ? this._hass?.states?.[id] : undefined;
  }

  _available(key) {
    const state = this._state(key);
    return Boolean(state && !["unavailable", "unknown"].includes(state.state));
  }

  _on(key) { return this._state(key)?.state === "on"; }
  _operation() { return this._state("operation")?.state || "unknown"; }
  _running() { return ["run", "pause", "delayedstart", "aborting"].includes(this._operation()); }

  _rawProgress() {
    const value = Number(this._state("progress")?.state);
    return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : null;
  }

  _progress() {
    const raw = this._rawProgress();
    if (raw !== null && raw > 0) return raw;
    // Home Connect reports no progress for some programmes (e.g. Machine Care): fall back to a
    // time-based estimate from the elapsed and remaining times, so the ring and % still advance.
    const timing = this._timing();
    if (timing) return Math.round(timing.ratio * 100);
    return raw;
  }

  _program() {
    const invalid = ["", "unknown", "unavailable", "none"];
    const active = this._state("activeProgram")?.state || "";
    if (!invalid.includes(active)) return active;
    const selected = this._state("selectedProgram")?.state || "";
    return invalid.includes(selected) ? "" : selected;
  }

  _programLabel(value) {
    if (!value) return this._text.noProgram;
    const names = { ...DEFAULT_PROGRAMS, ...(this._config.program_names || {}) };
    return names[value] || value.replace(/^dishcare_dishwasher_program_/, "").replaceAll("_", " ");
  }

  _durationSeconds(key) {
    const state = this._state(key);
    const value = Number(state?.state);
    if (!Number.isFinite(value)) return null;
    const unit = String(state?.attributes?.unit_of_measurement || "s").toLowerCase();
    if (unit === "h" || unit === "hr" || unit === "hour" || unit === "hours") return value * 3600;
    if (unit === "min" || unit === "minute" || unit === "minutes") return value * 60;
    return value;
  }

  _remaining() {
    return this._formatDuration(this._durationSeconds("remainingTime"));
  }

  _timing() {
    if (!["run", "pause"].includes(this._operation())) return null;
    const remaining = this._durationSeconds("remainingTime");
    if (remaining === null || remaining < 0) return null;
    let elapsed = null;
    const progress = this._rawProgress();
    if (progress !== null && progress > 0 && progress < 100) elapsed = (remaining * progress) / (100 - progress);
    const operation = this._state("operation");
    if (elapsed === null && operation?.state === "run" && operation.last_changed) {
      const started = new Date(operation.last_changed).getTime();
      if (Number.isFinite(started)) elapsed = Math.max(0, (Date.now() - started) / 1000);
    }
    if (elapsed === null) return null;
    const total = elapsed + remaining;
    return { elapsed, total, ratio: total > 0 ? Math.min(1, elapsed / total) : 0 };
  }

  _formatDuration(seconds) {
    if (seconds === null || seconds < 0) return "";
    const rounded = Math.round(seconds / 60);
    const hours = Math.floor(rounded / 60);
    const minutes = rounded % 60;
    return hours ? `${hours} h ${String(minutes).padStart(2, "0")} min` : `${minutes} min`;
  }

  _finish() {
    const value = this._state("finish")?.state;
    let date = null;
    if (value && !["unknown", "unavailable", "none"].includes(value)) {
      const parsed = new Date(value);
      if (!Number.isNaN(parsed.getTime())) date = parsed;
    }
    if (!date) {
      const seconds = this._durationSeconds("remainingTime");
      if (seconds !== null && seconds >= 0) date = new Date(Date.now() + seconds * 1000);
    }
    if (!date) return "";
    return date.toLocaleTimeString(this._language === "de" ? "de-CH" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  _door() {
    const state = String(this._state("door")?.state || "").toLowerCase();
    if (["open", "ajar", "on"].includes(state)) return { label: this._text.open, icon: "mdi:door-open", tone: "warning" };
    if (state === "locked") return { label: this._text.locked, icon: "mdi:door-closed-lock", tone: "good" };
    return { label: this._text.closed, icon: "mdi:door-closed", tone: "muted" };
  }

  _maintenanceStatus(key) {
    const state = String(this._state(key)?.state || "").toLowerCase();
    if (!state || ["unknown", "unavailable", "none"].includes(state)) return null;
    if (key === "salt" || key === "rinseAid") {
      if (state === "empty") return { label: this._text.refillNeeded, tone: "bad" };
      if (state === "nearly_empty") return { label: this._text.refillSoon, tone: "warning" };
      return { label: this._text.ok, tone: "good" };
    }
    if (["on", "present", "confirmed", "true"].includes(state)) {
      const labels = {
        smartFilter: this._text.cleanFilter,
        machineCare: this._text.maintenanceNeeded,
        machineCareFilter: this._text.maintenanceNeeded,
        checkFilter: this._text.checkFilter,
        heaterCalcified: this._text.descale,
      };
      return { label: labels[key] || this._text.maintenanceNeeded, tone: "warning" };
    }
    return { label: this._text.ok, tone: "good" };
  }

  _manufacturer() {
    const entityId = Object.values(this._entities || {})[0];
    const deviceId = this._config.device_id || this._hass?.entities?.[entityId]?.device_id;
    return (deviceId && this._hass?.devices?.[deviceId]?.manufacturer) || "";
  }

  // The maker's logo: shipped with the card for known makers (or config "logo": an image URL, "none" to hide), else its name on a coloured badge.
  _badge() {
    const brand = this._manufacturer();
    if (this._config.logo === "none") return "";
    const logo = this._config.logo || Object.entries(BRAND_LOGOS).find(([maker]) => brand.toLowerCase().includes(maker))?.[1];
    if (logo) return `<span class="badge img"><img src="${this._escape(logo)}" alt="${this._escape(brand)}"></span>`;
    return brand ? `<span class="badge" aria-hidden="true">${this._escape(brand.toUpperCase().slice(0, 7))}</span>` : "";
  }

  _model() {
    const entityId = Object.values(this._entities || {})[0];
    const deviceId = this._config.device_id || this._hass?.entities?.[entityId]?.device_id;
    const device = deviceId ? this._hass?.devices?.[deviceId] : null;
    return device ? [device.manufacturer, device.model].filter(Boolean).join(" ") : "";
  }

  // A slim built-in dishwasher: the open top shows the tub and racks, then a black control strip
  // with a small display, a white door and a plinth.
  _machineSvg(online) {
    return `<svg class="dw ${online ? "lit" : ""}" viewBox="0 0 60 88" aria-hidden="true">
      <defs>
        <linearGradient id="dw-tub" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6f757b"/><stop offset="1" stop-color="#c9cdd1"/></linearGradient>
        <linearGradient id="dw-door" x1="0" x2="1"><stop offset="0" stop-color="#e9ebed"/><stop offset=".5" stop-color="#fbfbfc"/><stop offset="1" stop-color="#e4e6e9"/></linearGradient>
      </defs>
      <rect x="1" y="1" width="58" height="22" rx="1.5" fill="#e3e5e8" stroke="#b9bdc2" stroke-width=".6"/>
      <rect x="4.5" y="3" width="51" height="18.5" rx="1" fill="url(#dw-tub)"/>
      <path d="M7 13.5h46M7 18.5h46M9 13.5v5M15 13.5v5M21 13.5v5M27 13.5v5M33 13.5v5M39 13.5v5M45 13.5v5M51 13.5v5" stroke="#eef0f2" stroke-width=".7" fill="none" opacity=".85"/>
      <path d="M9 6.5h17v4.5H9zM34 6.5h17v4.5H34z" stroke="#eef0f2" stroke-width=".6" fill="none" opacity=".7"/>
      <rect x="0.5" y="22.5" width="59" height="5.5" rx=".6" fill="#1b1c1e"/>
      <circle cx="11" cy="25.2" r=".7" fill="#e53935"/><path d="M14 25.2h7M39 25.2h13" stroke="#8a8f95" stroke-width=".6" stroke-dasharray="1 1.3"/>
      <rect class="dw-display" x="25" y="23.6" width="10" height="3.2" rx=".5"/>
      <rect x="1" y="28.5" width="58" height="50.5" rx=".8" fill="url(#dw-door)" stroke="#cfd3d7" stroke-width=".6"/>
      <rect x="3" y="80" width="54" height="7" rx=".8" fill="#eceef0" stroke="#cfd3d7" stroke-width=".5"/>
    </svg>`;
  }

  _escape(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;
    if (!this._hass || this._discovering) {
      this.shadowRoot.innerHTML = this._frame(`<div class="message"><span class="spinner"></span>${this._text.loading}</div>`);
      return;
    }
    if (!this._entities || !Object.keys(this._entities).length) {
      this.shadowRoot.innerHTML = this._frame(`<div class="message error"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._text.missing}</div>`);
      return;
    }

    this._applyArmed();
    const t = this._text;
    const operation = this._operation();
    const progress = this._progress();
    const percentage = progress ?? 0;
    // An open ring: 270 degrees, with the gap at the bottom.
    const circumference = 2 * Math.PI * 58;
    const arc = circumference * 0.75;
    const filled = arc * (percentage / 100);
    const program = this._program();
    const finish = this._finish();
    const remaining = this._remaining();
    const door = this._door();
    const online = this._on("connectivity");
    const remote = this._on("remoteStart");
    const running = this._running();

    const startReady = this._available("start");
    const canPowerOn = this._available("power") && !this._on("power");
    const startLabel = startReady ? t.start : t.powerOn;
    const right = this._config.icon_position === "right";

    this.shadowRoot.innerHTML = this._frame(`
      <div class="card" role="group" aria-label="${this._escape(this._config.title)}" style="--accent:${this._escape(this._config.accent_color || "var(--primary-color)")}">
        <div class="head">
          ${this._badge()}
          <div class="name"><b>${this._escape(this._config.title || this._model())}</b><small><span class="lnk" role="button" tabindex="0" data-info="operation">${this._escape(t[operation] || t.unknown)}</span>${program ? ` · <span class="lnk" role="button" tabindex="0" data-info="${this._state("activeProgram") && !["", "unknown", "unavailable", "none"].includes(this._state("activeProgram").state) ? "activeProgram" : "selectedProgram"}">${this._escape(this._programLabel(program))}</span>` : ""}</small></div>
          ${this._state("connectivity") ? `<button class="pill ${online ? "good" : "bad"}" data-info="connectivity"><i class="dot"></i>${online ? t.online : t.offline}</button>` : ""}
        </div>
        <div class="top ${right ? "flip" : ""}">
          <div class="machine ${running ? "running" : ""} ${online || !this._state("connectivity") ? "" : "offline"}" data-info="connectivity" title="${this._state("connectivity") ? (online ? t.online : t.offline) : ""}">${this._config.image ? `<img class="photo" src="${this._escape(this._config.image)}" alt="">` : this._machineSvg(online)}${running ? '<i class="b1"></i><i class="b2"></i><i class="b3"></i>' : ""}</div>
          ${this._stats()}
          <div class="ring ${running ? "running" : ""}" title="${finish ? `${t.finish} ${this._escape(finish)}` : ""}">
            <svg viewBox="0 0 140 140"><circle class="track" cx="70" cy="70" r="58" style="stroke-dasharray:${arc} ${circumference}"></circle><circle class="value" cx="70" cy="70" r="58" style="stroke-dasharray:${filled} ${circumference}"></circle></svg>
            <b class="clock">${this._clock(this._countdownSeconds())}</b>
            <span class="operation ${this._escape(operation)}">${this._escape(t[operation] || t.unknown)}</span>
            <small class="pct">${Math.round(progress ?? 0)}%</small>
          </div>
        </div>
        <div class="status">
          ${this._state("door") ? `<button class="pill ${door.tone}" data-info="door"><ha-icon icon="${door.icon}"></ha-icon>${this._escape(door.label)}</button>` : ""}
          ${this._state("remoteStart") ? `<button class="pill ${remote ? "good" : "muted"}" data-info="remoteStart"><ha-icon icon="${remote ? "mdi:play-network" : "mdi:play-network-outline"}"></ha-icon>${remote ? t.remote : t.noRemote}</button>` : ""}
        </div>
        ${this._section("mdi:format-list-checks", [this._config.show_program && t.program, this._config.show_delay && !running && t.delay].filter(Boolean).join(" · "), this._controls(running))}
        ${this._section("mdi:tune-variant", t.options, this._optionControls())}
        ${running
          ? ""
          : startReady || canPowerOn ? `<footer class="sec"><button class="action start" data-action="start"><ha-icon icon="${startReady ? "mdi:play" : "mdi:power"}"></ha-icon>${startLabel}</button></footer>` : ""}
        ${this._actions()}
        ${this._maintenance()}
      </div>
    `);
    this._bind();
  }

  // Water and energy the selected programme will use (Home Connect gives a percentage of the
  // machine's most hungry programme), and how many programmes the machine has run.
  _stats() {
    const rows = [
      ["waterForecast", this._text.water, "mdi:water-outline", true],
      ["energyForecast", this._text.energy, "mdi:lightning-bolt-outline", true],
    ]
      .filter(([key]) => this._available(key))
      .map(([key, label, icon, percent]) => {
        const value = Number(this._state(key).state);
        if (!Number.isFinite(value)) return "";
        const shown = percent ? `${Math.round(value)}%` : String(Math.round(value));
        const bar = percent ? `<i class="bar"><i style="width:${Math.max(0, Math.min(100, value))}%"></i></i>` : "";
        return `<button class="stat" data-info="${key}" title="${this._escape(`${label}: ${shown}`)}"><ha-icon icon="${icon}"></ha-icon><span>${this._escape(label)}</span><b>${shown}</b>${bar}</button>`;
      })
      .join("");
    return rows ? `<div class="stats">${rows}</div>` : "";
  }

  _section(icon, label, body) {
    return body ? `<section class="sec"><div class="sec-head"><ha-icon icon="${icon}"></ha-icon><span>${this._escape(label)}</span></div>${body}</section>` : "";
  }

  _controls(running) {
    const program = this._programControl(running);
    const delay = this._delayControl(running);
    return program || delay ? `<div class="controls">${program}${delay}</div>` : "";
  }

  _programControl(running) {
    if (!this._config.show_program || !this._available("selectedProgram")) return "";
    const state = this._state("selectedProgram");
    const options = state.attributes?.options || [];
    if (!options.length) return "";
    const html = options.map((value) => `<option value="${this._escape(value)}" ${value === state.state ? "selected" : ""}>${this._escape(this._programLabel(value))}</option>`).join("");
    return `<div class="select"><select id="program" aria-label="${this._text.program}" ${running ? "disabled" : ""}>${html}</select><ha-icon icon="mdi:chevron-down"></ha-icon></div>`;
  }

  _delayControl(running) {
    if (!this._config.show_delay || !this._available("delay") || running) return "";
    return `<div class="segments" role="group" aria-label="${this._text.delay}"><button data-delay="0">${this._text.now}</button><button data-delay="3600">+1 h</button><button data-delay="10800">+3 h</button></div>`;
  }

  _optionControls() {
    if (!this._config.show_options) return "";
    const definitions = [
      ["intensiveZone", this._text.intensiveZone, "mdi:pot-steam"],
      ["varioSpeed", this._text.varioSpeed, "mdi:speedometer"],
      ["hygiene", this._text.hygiene, "mdi:shield-check-outline"],
      ["halfLoad", this._text.halfLoad, "mdi:circle-half-full"],
      ["silence", this._text.silence, "mdi:volume-off"],
      ["extraDry", this._text.extraDry, "mdi:weather-sunny"],
    ];
    // Only the options the dishwasher offers right now. Silence on demand only exists while a
    // programme runs, so before that it can be armed: the card switches it on once it appears.
    const buttons = definitions
      .filter(([key]) => this._available(key) || (key === "silence" && this._state(key)))
      .map(([key, label, icon]) => {
        if (!this._available(key)) {
          const armed = this._armed(key);
          return `<button class="chip ${armed ? "active armed" : ""}" data-arm="${key}" aria-pressed="${armed}" title="${this._text.armHint}"><ha-icon icon="${icon}"></ha-icon>${this._escape(label)}${armed ? ` · ${this._text.atStart}` : ""}</button>`;
        }
        const active = this._on(key);
        return `<button class="chip ${active ? "active" : ""}" data-toggle="${key}" aria-pressed="${active}"><ha-icon icon="${icon}"></ha-icon>${this._escape(label)}</button>`;
      })
      .join("");
    return buttons ? `<div class="chips" role="group" aria-label="${this._text.options}">${buttons}</div>` : "";
  }

  _armKey(key) {
    return `dishwasher-card:armed:${this._entities?.[key] || key}`;
  }

  _armed(key) {
    try {
      return globalThis.localStorage?.getItem(this._armKey(key)) === "1";
    } catch {
      return false;
    }
  }

  _setArmed(key, value) {
    try {
      if (value) globalThis.localStorage?.setItem(this._armKey(key), "1");
      else globalThis.localStorage?.removeItem(this._armKey(key));
    } catch {
      // Storage is optional.
    }
  }

  // An armed option is switched on as soon as the dishwasher offers it, then forgotten.
  _applyArmed() {
    for (const key of ["silence"]) {
      if (this._armed(key) && this._available(key)) {
        this._setArmed(key, false);
        if (!this._on(key)) this._service("switch", "turn_on", { entity_id: this._entities[key] });
      }
    }
  }

  _maintenance() {
    if (!this._config.show_maintenance) return "";
    const t = this._text;
    // One tile per job. Home Connect reports some jobs through several entities (Machine Care has its own
    // reminder, a combined "Machine Care & Filter" reminder and a run counter; the filter has the Smart Filter
    // and the Check Filter System reminders), so those are merged into one tile instead of repeating it.
    const groups = [
      { key: "salt", keys: ["salt"], label: t.salt, icon: "mdi:shaker-outline" },
      { key: "rinseAid", keys: ["rinseAid"], label: t.rinseAid, icon: "mdi:bottle-tonic-outline" },
      { key: "machineCare", keys: ["machineCare", "machineCareFilter"], runs: "machineCareRemainingRuns", label: t.machineCare, icon: "mdi:dishwasher-alert" },
      { key: "filter", keys: ["smartFilter", "checkFilter"], label: t.filter, icon: "mdi:filter-outline" },
      { key: "heaterCalcified", keys: ["heaterCalcified"], label: t.waterHeater, icon: "mdi:kettle-alert-outline" },
    ];
    const rank = { bad: 0, warning: 1, good: 2 };
    const tiles = [];
    for (const group of groups) {
      const found = group.keys
        .filter((key) => this._available(key))
        .map((key) => ({ key, status: this._maintenanceStatus(key) }))
        .filter((item) => item.status)
        .sort((x, y) => rank[x.status.tone] - rank[y.status.tone]);
      const runs = group.runs && this._available(group.runs) ? Number(this._state(group.runs).state) : NaN;
      if (!found.length && !Number.isFinite(runs)) continue;
      let info = found[0]?.key;
      let status = found[0]?.status;
      if (!status || status.tone === "good") {
        if (Number.isFinite(runs)) {
          info = group.runs;
          status = { label: t.runsLeft.replace("{n}", runs), tone: runs <= 0 ? "warning" : "good" };
        }
      }
      tiles.push({ key: info, label: group.label, icon: group.icon, status });
    }
    if (!tiles.length) return "";
    // Items that need attention first.
    tiles.sort((x, y) => rank[x.status.tone] - rank[y.status.tone]);
    const flagged = tiles.filter((tile) => tile.status.tone !== "good");
    const tone = flagged.some((tile) => tile.status.tone === "bad") ? "bad" : flagged.length ? "warning" : "good";
    const badge = flagged.length ? `${flagged.length} ${t.needAttention}` : t.allOk;
    const html = tiles
      .map(({ key, label, icon, status }) => `<button class="mnt-tile ${status.tone}" data-info="${key}" title="${this._escape(`${label}: ${status.label}`)}"><span class="mnt-icon"><ha-icon icon="${icon}"></ha-icon></span><span class="mnt-name">${this._escape(label)}</span><span class="mnt-state">${this._escape(status.label)}</span></button>`)
      .join("");
    // The row splits its width evenly between the tiles it has; on a narrow card more than three tiles
    // wrap into two balanced rows, so tiles never get squeezed past the card's width.
    const columns = tiles.length;
    const narrow = columns > 3 ? Math.ceil(columns / 2) : columns;
    return `<section class="mnt" aria-label="${t.maintenance}"><div class="mnt-head"><ha-icon icon="mdi:tools"></ha-icon><span>${t.maintenance}</span><b class="mnt-badge ${tone}">${badge}</b></div><div class="mnt-grid" style="--mnt-cols:${columns};--mnt-cols-narrow:${narrow}">${html}</div></section>`;
  }

  _actions() {
    const stop = Boolean(this._state("stop")) && this._running();
    return stop ? `<footer class="sec"><button class="action danger" data-action="stop"><ha-icon icon="mdi:stop-circle-outline"></ha-icon>${this._text.stop}</button></footer>` : "";
  }

  _bind() {
    this.shadowRoot.querySelectorAll("[data-info]").forEach((element) => element.addEventListener("click", () => this._moreInfo(element.dataset.info)));
    this.shadowRoot.querySelectorAll("[data-toggle]").forEach((element) => element.addEventListener("click", () => this._service("homeassistant", "toggle", { entity_id: this._entities[element.dataset.toggle] })));
    this.shadowRoot.querySelectorAll("[data-arm]").forEach((element) => element.addEventListener("click", () => {
      this._setArmed(element.dataset.arm, !this._armed(element.dataset.arm));
      this._render();
    }));
    this.shadowRoot.querySelectorAll("[data-delay]").forEach((element) => element.addEventListener("click", () => this._service("number", "set_value", { entity_id: this._entities.delay, value: Number(element.dataset.delay) })));
    this.shadowRoot.querySelector('[data-action="start"]')?.addEventListener("click", () => {
      if (this._available("start")) this._service("button", "press", { entity_id: this._entities.start });
      else this._service("switch", "turn_on", { entity_id: this._entities.power });
    });
    this.shadowRoot.querySelector('[data-action="stop"]')?.addEventListener("click", () => {
      if (globalThis.confirm(this._text.confirm)) this._service("button", "press", { entity_id: this._entities.stop });
    });
    this.shadowRoot.getElementById("program")?.addEventListener("change", (event) => this._service("select", "select_option", { entity_id: this._entities.selectedProgram, option: event.target.value }));
  }

  _moreInfo(key) {
    const entityId = this._entities[key];
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  async _service(domain, service, data) {
    try {
      await this._hass.callService(domain, service, data);
    } catch (error) {
      console.error(`dishwasher-card ${domain}.${service} failed`, error);
    }
  }

  _frame(content) {
    return `<style>
      :host{display:block;container-type:inline-size}ha-card{overflow-x:hidden;overflow-y:auto;max-height:680px}.card{padding:14px 16px 14px;color:var(--primary-text-color);display:flex;flex-direction:column;gap:8px}.sec{border-top:1px solid var(--divider-color);padding-top:9px}.sec-head{display:flex;align-items:center;gap:8px;font-size:.85rem;font-weight:600;margin-bottom:8px}.sec-head ha-icon{--mdc-icon-size:18px;display:flex;color:var(--secondary-text-color)}
      .good{color:var(--success-color,#43a047)}.bad{color:var(--error-color,#db4437)}.warning{color:var(--warning-color,#f9a825)}.muted{color:var(--secondary-text-color)}
      .top{display:flex;align-items:center;justify-content:space-around;gap:14px;padding:2px 0}.top.flip{flex-direction:row-reverse}
      .machine{width:84px;height:110px;flex:none;display:grid;place-items:center;position:relative;overflow:hidden;cursor:pointer}.photo{height:108px;width:auto;display:block;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}.dw{height:108px;width:auto;display:block;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}.dw-display{fill:#3a3c40}.lit .dw-display{fill:var(--accent)}.machine.offline{opacity:.55}.machine.running .dw-display{animation:blink 1.6s ease-in-out infinite}.machine i{position:absolute;border:2px solid var(--accent);border-radius:50%;opacity:0;animation:bubble 2.4s ease-in-out infinite}.b1{width:8px;height:8px;left:34px;bottom:22px}.b2{width:6px;height:6px;left:50px;bottom:18px;animation-delay:.7s!important}.b3{width:9px;height:9px;right:32px;bottom:24px;animation-delay:1.3s!important}
      .ring{width:106px;height:106px;flex:none;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(135deg)}circle{fill:none;stroke-width:9;stroke-linecap:round}.track{stroke:var(--divider-color)}.value{stroke:var(--accent);transition:stroke-dasharray .4s}.ring .clock{font-size:1.45rem;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}.ring .operation{font-size:.78rem;font-weight:600;color:var(--secondary-text-color)}.ring .pct{position:absolute;bottom:4px;font-size:.75rem;font-weight:600;color:var(--accent);font-variant-numeric:tabular-nums}
      .stats{flex:1;min-width:0;max-width:150px;display:flex;flex-direction:column;gap:6px}.stat{border:0;background:none;color:inherit;font:inherit;padding:0;cursor:pointer;display:grid;grid-template-columns:18px 1fr auto;align-items:center;column-gap:6px;row-gap:3px;text-align:start}.stat ha-icon{--mdc-icon-size:16px;display:flex;color:var(--secondary-text-color)}.stat span{font-size:.78rem;color:var(--secondary-text-color)}.stat b{font-size:.82rem;font-weight:600;font-variant-numeric:tabular-nums}.stat .bar{grid-column:2/4;height:4px;border-radius:999px;background:var(--divider-color);overflow:hidden;display:block}.stat .bar i{display:block;height:100%;border-radius:inherit;background:var(--accent)}
      .operation.run{color:var(--success-color,#43a047)!important}.operation.pause,.operation.delayedstart{color:var(--warning-color,#f9a825)!important}.operation.error{color:var(--error-color,#db4437)!important}
      .status{display:flex;flex-wrap:wrap;gap:6px}.pill{border:0;border-radius:999px;background:color-mix(in srgb,currentColor 12%,var(--secondary-background-color));font:inherit;font-size:.85rem;padding:6px 12px 6px 9px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:box-shadow .18s}.pill ha-icon{--mdc-icon-size:17px;display:flex}.pill .dot{width:8px;height:8px;border-radius:50%;background:currentColor}.head{display:flex;align-items:center;gap:10px}.name{flex:1;display:flex;flex-direction:column;min-width:0}.badge{width:40px;height:40px;flex:none;border-radius:var(--card-badge-radius, 10px);display:grid;place-items:center;overflow:hidden;background:var(--accent);color:var(--text-primary-color,#fff);font-size:.6rem;font-weight:800;letter-spacing:.03em;box-shadow:0 4px 12px rgba(0,0,0,.25)}.badge.img{background:#fff}.badge img{width:100%;height:100%;object-fit:contain;display:block}.name b{font-size:var(--card-title-size, 1.1rem);font-weight:var(--card-title-weight, 500);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.name small{font-size:var(--card-sub-size, .85rem);color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lnk{cursor:pointer;border-radius:6px;padding:0 2px;transition:background .15s}.lnk:hover{background:color-mix(in srgb,var(--accent) 16%,transparent)}
      .controls{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.select{position:relative}.select select{color-scheme:var(--dw-scheme,normal);width:100%;height:36px;appearance:none;border:1px solid var(--divider-color);border-radius:999px;padding:0 34px 0 14px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}.select option{background:var(--dropdown-background-color,var(--primary-background-color,#1c1c1c));color:var(--dropdown-text-color,var(--primary-text-color))}.select select:disabled{opacity:.6;cursor:default}.select>ha-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none;--mdc-icon-size:20px}
      .segments{display:flex;gap:2px;padding:3px;height:36px;box-sizing:border-box;border:1px solid var(--divider-color);border-radius:999px;background:var(--secondary-background-color)}.segments button{flex:1 1 0;border:0;border-radius:999px;background:transparent;color:inherit;font:inherit;cursor:pointer;transition:background .15s}
      .chips{display:flex;flex-wrap:wrap;gap:6px}.chip{border:1px solid var(--divider-color);border-radius:999px;background:var(--secondary-background-color);color:inherit;font:inherit;font-size:.85rem;padding:5px 11px 5px 8px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;transition:box-shadow .18s,border-color .18s}.chip ha-icon{--mdc-icon-size:16px;display:flex;color:var(--secondary-text-color)}.chip.active{border-color:transparent;background:var(--pick-bg);color:var(--pick-fg);box-shadow:var(--pick-ring);font-weight:600}.chip.armed{border-style:dashed}.chip:disabled{opacity:.45;cursor:default;box-shadow:none}
      .mnt{border-top:1px solid var(--divider-color);padding-top:10px}.mnt-head{display:flex;align-items:center;gap:8px;font-size:.85rem;font-weight:600;margin-bottom:8px}.mnt-head>ha-icon{--mdc-icon-size:18px;display:flex;color:var(--secondary-text-color)}.mnt-head span{flex:1}.mnt-badge{font-size:.75rem;font-weight:600;border-radius:999px;padding:2px 9px;background:color-mix(in srgb,currentColor 14%,transparent)}
      .mnt-grid{display:grid;grid-template-columns:repeat(var(--mnt-cols,4),minmax(0,1fr));gap:5px}.mnt-tile{--tone:var(--success-color,#43a047);position:relative;min-height:56px;border:1px solid transparent;border-radius:12px;background:var(--secondary-background-color);padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:inherit;font:inherit;min-width:0}.mnt-tile.warning{--tone:var(--warning-color,#f9a825)}.mnt-tile.bad{--tone:var(--error-color,#db4437)}.mnt-tile.mnt-tile.warning,.mnt-tile.mnt-tile.bad{background-image:linear-gradient(color-mix(in srgb,var(--tone) 16%,transparent),color-mix(in srgb,var(--tone) 16%,transparent))}.mnt-icon{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent)}.mnt-icon ha-icon{--mdc-icon-size:16px;display:flex}.mnt-name{font-size:.68rem;line-height:1.15;text-align:center;max-width:100%;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.mnt-state{font-size:.64rem;font-weight:600;color:var(--tone);text-align:center;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
      footer{display:flex}.action{flex:1;border:0;border-radius:999px;min-height:40px;display:flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:700;cursor:pointer}.action.start{background:transparent;color:var(--accent);border:1px solid color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:none}.action ha-icon{--mdc-icon-size:20px;display:flex}.danger{background:color-mix(in srgb,var(--error-color,#db4437) 14%,var(--secondary-background-color));color:var(--error-color,#db4437)}
      .message{min-height:120px;padding:24px;display:flex;align-items:center;justify-content:center;gap:10px;color:var(--secondary-text-color)}.error{color:var(--error-color,#db4437)}.spinner{width:24px;height:24px;border:3px solid var(--divider-color);border-top-color:var(--primary-color);border-radius:50%;animation:spin .8s linear infinite}
      @keyframes spin{to{transform:rotate(360deg)}}@keyframes blink{50%{opacity:.35}}@keyframes bubble{0%{transform:translateY(0) scale(.6);opacity:0}25%{opacity:.8}100%{transform:translateY(-40px) scale(1.15);opacity:0}}
      /* Hover and press as on the JBL card: a soft shadow with a thin accent ring on hover, a stronger glow on Start and Stop, a small press on click. */
      .action,.pill,.chip,.stat,.mnt-tile,.seg button{transition:box-shadow .16s,background .12s,color .12s,border-color .16s,transform .1s}
      
      .action.start:not(:disabled):hover{background:color-mix(in srgb,var(--accent) 12%,transparent);border-color:var(--accent);box-shadow:0 6px 20px color-mix(in srgb,var(--accent) 45%,transparent)}.action.start.on{background:var(--accent);border-color:var(--accent);color:var(--text-primary-color,#fff);box-shadow:0 6px 20px color-mix(in srgb,var(--accent) 55%,transparent)}.action.start.on:not(:disabled):hover{background:var(--accent);box-shadow:0 8px 26px color-mix(in srgb,var(--accent) 70%,transparent)}.danger:not(:disabled):hover{box-shadow:0 8px 26px color-mix(in srgb,var(--error-color,#db4437) 55%,transparent)}
      .action:not(:disabled):active,.pill:not(:disabled):active,.chip:not(:disabled):active,.seg button:not(:disabled):active,.mnt-tile:active{transform:scale(.96)}
      @container(max-width:340px){.mnt-grid{grid-template-columns:repeat(var(--mnt-cols-narrow,2),minmax(0,1fr))}}@container(max-width:300px){.controls{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
    </style><ha-card>${content}</ha-card>`;
  }
}

if (!customElements.get("dishwasher-card")) customElements.define("dishwasher-card", DishwasherCard);

const EDITOR_TEXT = {
  de: { device_id: "Gerät", title: "Titel", accent_color: "Akzentfarbe (CSS, z. B. #1976d2)", show_program: "Programm anzeigen", show_delay: "Startverzögerung anzeigen", show_options: "Optionen anzeigen", show_maintenance: "Wartung anzeigen", icon_position: "Geschirrspüler-Symbol", logo: "Logo des Herstellers (Bild-URL)", image: "Foto des Geschirrspülers (Bild-URL)", left: "Links", right: "Rechts", entities: "Entitäten (leer = automatisch vom Gerät)" },
  en: { device_id: "Device", title: "Title", accent_color: "Accent colour (CSS, e.g. #1976d2)", show_program: "Show programme", show_delay: "Show start delay", show_options: "Show options", show_maintenance: "Show maintenance", icon_position: "Dishwasher icon", logo: "Maker's logo (image URL)", image: "Photo of the dishwasher (image URL)", left: "Left", right: "Right", entities: "Entities (empty = found on the device)" },
};
const ENTITY_DOMAINS = {
  connectivity: "binary_sensor", remoteStart: ["binary_sensor", "switch"], door: ["binary_sensor", "sensor"], operation: "sensor",
  finish: "sensor", remainingTime: "sensor", progress: "sensor", activeProgram: "sensor", selectedProgram: "select",
  delay: "number", halfLoad: "switch", hygiene: "switch", intensiveZone: "switch", power: "switch", silence: "switch",
  varioSpeed: "switch", extraDry: "switch", stop: "button", start: "button", salt: ["sensor", "binary_sensor"], rinseAid: ["sensor", "binary_sensor"],
  machineCareRemainingRuns: "sensor", machineCare: ["sensor", "binary_sensor"], smartFilter: ["sensor", "binary_sensor"],
  machineCareFilter: ["sensor", "binary_sensor"], checkFilter: ["sensor", "binary_sensor"], heaterCalcified: ["sensor", "binary_sensor"], waterForecast: "sensor", energyForecast: "sensor", startCount: "sensor",
};
const editorLabel = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

/** Visual editor: device, title, colour, sections, and an optional override for every entity. */
class DishwasherCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  get _text() {
    const language = String(this._hass?.locale?.language || this._hass?.language || "de").toLowerCase();
    return EDITOR_TEXT[language.startsWith("de") ? "de" : "en"];
  }

  _schema() {
    return [
      { name: "device_id", selector: { device: { filter: [{ integration: "home_connect" }, { integration: "homeconnect_ws" }] } } },
      { name: "title", selector: { text: {} } },
      { name: "logo", selector: { text: {} } },
      { name: "image", selector: { text: {} } },
      { name: "accent_color", selector: { text: {} } },
      { name: "icon_position", selector: { select: { mode: "dropdown", options: [{ value: "left", label: this._text.left }, { value: "right", label: this._text.right }] } } },
      { type: "grid", name: "", schema: ["show_program", "show_delay", "show_options", "show_maintenance"].map((name) => ({ name, selector: { boolean: {} } })) },
      { type: "expandable", name: "entities", title: this._text.entities, schema: Object.keys(SUFFIXES).map((name) => ({ name, selector: { entity: { domain: ENTITY_DOMAINS[name], ...(this._deviceEntities().length ? { include_entities: this._deviceEntities() } : {}) } } })) },
    ];
  }

  _deviceEntities() {
    const device = this._config?.device_id;
    if (!device || !this._hass?.entities) return [];
    return Object.values(this._hass.entities).filter((entry) => entry.device_id === device).map((entry) => entry.entity_id);
  }

  _changed(value) {
    const config = { ...this._config, ...value };
    for (const key of ["device_id", "title", "accent_color", "logo", "image"]) if (config[key] === "" || config[key] == null) delete config[key];
    const entities = Object.fromEntries(Object.entries(value.entities || {}).filter(([, id]) => id));
    if (Object.keys(entities).length) config.entities = entities;
    else delete config.entities;
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (schema) => this._text[schema.name] || editorLabel(schema.name);
      this._form.addEventListener("value-changed", (event) => this._changed(event.detail.value));
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = { show_program: true, show_delay: true, show_options: true, show_maintenance: false, ...this._config, entities: this._config.entities || {} };
  }
}

if (!customElements.get("dishwasher-card-editor")) customElements.define("dishwasher-card-editor", DishwasherCardEditor);

globalThis.customCards = globalThis.customCards || [];
const matchesEntity = (entity, terms) => {
  const entityId = String(entity?.entity_id || entity || "").toLowerCase();
  const name = String(entity?.attributes?.friendly_name || entity?.name || "").toLowerCase();
  return terms.some((term) => entityId.includes(term) || name.includes(term));
};

globalThis.customCards.push({
  type: "dishwasher-card",
  name: "Home Connect Dishwasher Card",
  description: "Home Connect dishwasher control card",
  preview: true,
  getEntitySuggestion: (hass, entityId) => {
    if (!matchesEntity(hass.states?.[entityId], ["dishwasher", "geschirrspuler", "geschirrspüler", "dishcare_dishwasher"])) return null;
    const device_id = hass.entities?.[entityId]?.device_id;
    if (!device_id) return null;
    return {
      config: {
        type: "custom:dishwasher-card",
        device_id,
      },
    };
  },
});
console.info(`%c DISHWASHER-CARD %c ${VERSION} `, "color:#fff;background:#1976d2;font-weight:700", "color:#1976d2;background:#fff;font-weight:700");
/* ---- Shared look (hover glow, labels that fit) ---- */
(() => {
  const TAG = 'dishwasher-card';
  // Hover: anything you can tap gets a soft shadow and a ring in the card's own accent; tabs too.
  const CSS = `
    /* The shared design rules of these cards (one template for all of them):
       hover: --card-hover (a glow in the card's colour, a ring and a light fill); keyboard focus: the same ring;
       selected (a chosen tab, mode, option or day): --pick-bg / --pick-fg / --pick-ring, a light tint and ring in the card's colour;
       header: the logo 40px with --card-badge-radius corners, the title --card-title-size / --card-title-weight, the line under it --card-sub-size. */
    /* The logo in the header opens the device's page in Settings. */
    :is(.head, header) .badge { cursor: pointer; transition: box-shadow .2s ease; }
    :is(.head, header) .badge:hover { box-shadow: var(--card-hover); }
    /* An icon keeps its place while it loads, so the text beside it never gets narrower afterwards. */
    ha-icon:not([hidden]) { min-width: var(--mdc-icon-size, 24px); min-height: var(--mdc-icon-size, 24px); }
    :host { --card-glow: 0 4px 14px color-mix(in srgb, var(--accent, var(--primary-color)) 30%, transparent), 0 0 0 1px color-mix(in srgb, var(--accent, var(--primary-color)) 45%, transparent); --card-hover: var(--card-glow), inset 0 0 0 999px color-mix(in srgb, var(--primary-text-color) 6%, transparent); --pick-bg: color-mix(in srgb, var(--accent, var(--primary-color)) 20%, transparent); --pick-fg: color-mix(in srgb, var(--accent, var(--primary-color)) 65%, var(--primary-text-color)); --pick-ring: inset 0 0 0 1px color-mix(in srgb, var(--accent, var(--primary-color)) 45%, transparent); --card-title-size: 1.1rem; --card-title-weight: 500; --card-sub-size: .85rem; --card-badge-radius: 10px; }
    :where(button, [role="button"], [role="tab"], select, a[href], .machine, .stat, .mnt-tile) { -webkit-tap-highlight-color: transparent; transition: box-shadow .2s ease, background-color .2s ease, border-color .2s ease; }
    :where(button, [role="button"], [role="tab"], select, a[href], .machine, .stat, .mnt-tile):not(:disabled):not([disabled]):hover { box-shadow: var(--card-hover); }
    /* Keyboard focus: the same ring on every card. */
    :where(button, [role="button"], [role="tab"], select, input, summary, a[href]):focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  `;
  let sheet;
  const style = () => {
    if (!sheet && typeof CSSStyleSheet === 'function' && 'replaceSync' in CSSStyleSheet.prototype) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
    }
    return sheet;
  };
  // Labels that would be cut with "…" shrink instead (down to 75%). Labels of the same kind in the same place
  // (every title in a tile, every value in a wide row, every tab name) share one size, so they never differ,
  // and that size only goes down while the card keeps its width, so changing values don't make it jump.
  const STATE = /^(off|on|link|active|armed|running|ok|warn|danger|more|end|hidden)$/;
  const kind = (el) => {
    const own = [...el.classList].filter((c) => !STATE.test(c)).sort().join('.');
    const box = el.parentElement?.closest('[class]');
    const where = box ? [...box.classList].filter((c) => !STATE.test(c)).sort().join('.') : '';
    // Labels share a size within one section (tab) of a card, not across sections.
    return `${el.closest('[data-section]')?.dataset.section ?? ''}|${el.localName}.${own}<${box?.localName ?? ''}.${where}`;
  };
  // Whether an element is a label that can be cut with "…" is looked up once per element.
  const LABEL = new WeakMap();
  const isLabel = (el) => {
    let v = LABEL.get(el);
    if (v === undefined) { v = getComputedStyle(el).textOverflow === 'ellipsis'; LABEL.set(el, v); }
    return v;
  };
  // s: { sizes, bases, outliers } per card. Only groups that are new or have a label cut are measured again,
  // so a redraw that changes a few values costs one layout, not a few per group.
  const fit = (root, s) => {
    const groups = new Map();
    for (const el of root.querySelectorAll('*')) {
      if (el.style.fontSize && el.dataset.fit === undefined) continue;
      if (!isLabel(el) || !el.clientWidth) continue; // the cached style check first: only labels are measured
      const key = kind(el);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(el);
    }
    // 1) Writes only: a new label in a group that already has its size takes it straight away.
    for (const [key, els] of groups) {
      const size = s.sizes.get(key), base = s.bases.get(key);
      if (size === undefined || base === undefined) continue;
      for (const el of els) if (el.dataset.fit === undefined) { el.style.fontSize = size < base ? `${size}px` : ''; el.dataset.fit = ''; }
    }
    // 2) Reads only: which groups are new, or have a label that is cut now (other than one too long at any size).
    const todo = [...groups].filter(([key, els]) => !s.sizes.has(key)
      || els.some((el) => el.scrollWidth > el.clientWidth && !s.outliers.get(key)?.has(el.textContent)));
    // 3) Only those are fitted again.
    for (const [key, els] of todo) {
      els.forEach((el) => { el.style.fontSize = ''; });
      const base = parseFloat(getComputedStyle(els[0]).fontSize);
      let size = Math.min(s.sizes.get(key) ?? base, base);
      const set = () => els.forEach((el) => { el.style.fontSize = size < base ? `${size}px` : ''; el.dataset.fit = ''; });
      // A label too long to fit even at the smallest size is cut with "…" instead, and doesn't make the others smaller.
      const keep = size;
      size = base * 0.75; set();
      const fitting = els.filter((el) => el.scrollWidth <= el.clientWidth);
      s.outliers.set(key, new Set(els.filter((el) => !fitting.includes(el)).map((el) => el.textContent)));
      size = keep; set();
      while (fitting.some((el) => el.scrollWidth > el.clientWidth) && size > base * 0.75) { size -= 0.5; set(); }
      s.sizes.set(key, size); s.bases.set(key, base);
    }
  };
  // A link to this card (…?card=<tag>, and &entity=<id> when the page has more than one) scrolls to it and
  // makes it glow once; the dashboard's pop-ups use it to jump to a device's own page.
  const focus = (card) => {
    const q = new URLSearchParams(location.search);
    if (q.get('card') !== TAG) return;
    const want = q.get('entity');
    if (want && card._config?.entity !== want) return;
    setTimeout(() => {
      if (!card.isConnected) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const ring = 'color-mix(in srgb, var(--primary-color) 70%, transparent)';
      card.animate([{ boxShadow: '0 0 0 0 transparent' }, { boxShadow: `0 0 0 3px ${ring}`, offset: 0.25 }, { boxShadow: `0 0 0 3px ${ring}`, offset: 0.7 }, { boxShadow: '0 0 0 0 transparent' }], { duration: 2200, easing: 'ease-out' });
      q.delete('card'); q.delete('entity');
      history.replaceState(history.state, '', `${location.pathname}${q.toString() ? `?${q}` : ''}${location.hash}`);
    }, 450);
  };
  // Tapping the logo in the header opens the device's page in Settings (its integration, entities and logs).
  const deviceOf = (card) => {
    const direct = card._dev?.id ?? card._device?.id;
    if (direct) return direct;
    const entities = (card._hass ?? card.hass)?.entities ?? {};
    const ids = [];
    const take = (v) => { if (typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v) && !ids.includes(v)) ids.push(v); };
    for (const src of [card._entity, card._config?.entity, card._config, card._c, card._roles, card._map, card._entities]) {
      if (src && typeof src === 'object') Object.values(src).forEach(take); else take(src);
    }
    return ids.map((id) => entities[id]?.device_id).find(Boolean);
  };
  const openDevice = (card, ev) => {
    const badge = ev.composedPath().find((el) => el instanceof Element && el.classList.contains('badge') && el.closest('.head, header'));
    // A card can name its own page (the Raspberry Pi card opens the hardware page); otherwise the device's page.
    const id = badge && !card._logoPath && deviceOf(card);
    const path = badge && (card._logoPath ?? (id ? `/config/devices/device/${id}` : undefined));
    if (!path) return;
    ev.stopPropagation();
    history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  };
  const setup = (card) => {
    const root = card.shadowRoot;
    if (!root || card.__shared) return !!card.__shared;
    card.__shared = true;
    const s = style();
    if (s && !root.adoptedStyleSheets.includes(s)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, s];
    // New text is fitted before the browser draws it, so a label never shows big and then shrinks.
    // A new card width (the dashboard laying itself out while it loads, a turned phone) starts the sizes over
    // straight away, also before the browser draws, and so does the font finishing loading.
    const sizes = { sizes: new Map(), bases: new Map(), outliers: new Map() };
    const later = () => { sizes.sizes.clear(); sizes.bases.clear(); sizes.outliers.clear(); fit(root, sizes); };
    // The second look, a frame later, catches an icon or font that finished loading; it only measures what changed.
    let next = 0;
    card.__sharedObs = [new MutationObserver(() => { fit(root, sizes); cancelAnimationFrame(next); next = requestAnimationFrame(() => fit(root, sizes)); }), new ResizeObserver(later)];
    card.__sharedObs[0].observe(root, { childList: true, subtree: true, characterData: true });
    card.__sharedObs[1].observe(card);
    later();
    document.fonts?.ready?.then(() => { if (card.isConnected) later(); });
    card.__focus = () => focus(card);
    window.addEventListener('location-changed', card.__focus);
    focus(card);
    if (!root.__deviceLink) { root.__deviceLink = true; root.addEventListener('click', (ev) => openDevice(card, ev)); }
    return true;
  };
  const patch = (C) => {
    if (!C || C.prototype.__sharedLook) return;
    C.prototype.__sharedLook = true;
    const connected = C.prototype.connectedCallback;
    const disconnected = C.prototype.disconnectedCallback;
    C.prototype.connectedCallback = function (...args) {
      const result = connected?.apply(this, args);
      if (!setup(this)) requestAnimationFrame(() => setup(this));
      return result;
    };
    C.prototype.disconnectedCallback = function (...args) {
      this.__sharedObs?.forEach((o) => o.disconnect());
      if (this.__focus) window.removeEventListener('location-changed', this.__focus);
      this.__shared = false;
      return disconnected?.apply(this, args);
    };
    // A card whose shadow root is made after it's attached (on the first hass) is picked up here.
    const hassDesc = Object.getOwnPropertyDescriptor(C.prototype, 'hass');
    if (hassDesc?.set) {
      Object.defineProperty(C.prototype, 'hass', {
        ...hassDesc,
        set(value) { hassDesc.set.call(this, value); if (!this.__shared && this.isConnected) setup(this); },
      });
    }
  };
  if (customElements.get(TAG)) patch(customElements.get(TAG));
  else customElements.whenDefined(TAG).then(() => patch(customElements.get(TAG)));
})();
/* ---- end shared look ---- */
