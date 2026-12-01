import assert from "node:assert/strict";
import test from "node:test";

import {
  createHass,
  entityState,
  installCardDom,
} from "./test-helpers.mjs";

const registry = installCardDom();
await import("../../src/homeassistant_custom_dishwasher_card.js");
const DishwasherCard = registry.get("dishwasher-card");

function createCard({
  language = "de",
  entities = {},
  states = {},
  config = {},
} = {}) {
  const card = new DishwasherCard();
  card._config = {
    title: "Geschirrspüler",
    show_program: true,
    show_delay: true,
    show_options: true,
    ...config,
  };
  card._entities = entities;
  card._hass = createHass(states, language);
  return card;
}

test("selects German and English labels", () => {
  assert.equal(createCard({ language: "de-DE" })._language, "de");
  assert.equal(createCard({ language: "en-US" })._text.progress, "Progress");
});

test("tracks state availability and running operation states", () => {
  const entities = {
    operation: "sensor.dishwasher_operation",
    connectivity: "binary_sensor.dishwasher_connectivity",
  };
  const states = {
    "sensor.dishwasher_operation": entityState("run"),
    "binary_sensor.dishwasher_connectivity": entityState("on"),
  };
  const card = createCard({ entities, states });

  assert.equal(card._available("operation"), true);
  assert.equal(card._on("connectivity"), true);
  assert.equal(card._operation(), "run");
  assert.equal(card._running(), true);

  for (const state of ["pause", "delayedstart", "aborting"]) {
    card._hass.states["sensor.dishwasher_operation"] = entityState(state);
    assert.equal(card._running(), true);
  }

  card._hass.states["sensor.dishwasher_operation"] = entityState("ready");
  assert.equal(card._running(), false);
  card._hass.states["sensor.dishwasher_operation"] = entityState("unknown");
  assert.equal(card._available("operation"), false);
});

test("clamps progress and rejects non-numeric values", () => {
  const entities = { progress: "sensor.dishwasher_progress" };
  const card = createCard({
    entities,
    states: { "sensor.dishwasher_progress": entityState("125") },
  });

  assert.equal(card._progress(), 100);
  card._hass.states["sensor.dishwasher_progress"] = entityState("-5");
  assert.equal(card._progress(), 0);
  card._hass.states["sensor.dishwasher_progress"] = entityState("unknown");
  assert.equal(card._progress(), null);
});

test("prefers an active program and formats program labels", () => {
  const entities = {
    activeProgram: "sensor.dishwasher_active",
    selectedProgram: "select.dishwasher_selected",
  };
  const states = {
    "sensor.dishwasher_active": entityState(
      "dishcare_dishwasher_program_eco_50",
    ),
    "select.dishwasher_selected": entityState(
      "dishcare_dishwasher_program_auto_2",
    ),
  };
  const card = createCard({ entities, states });

  assert.equal(card._program(), "dishcare_dishwasher_program_eco_50");
  assert.equal(
    card._programLabel("dishcare_dishwasher_program_eco_50"),
    "Eco 50°",
  );

  card._hass.states["sensor.dishwasher_active"] = entityState("none");
  assert.equal(card._program(), "dishcare_dishwasher_program_auto_2");

  card._config.program_names = { custom_program: "Custom program" };
  assert.equal(card._programLabel("custom_program"), "Custom program");
  assert.equal(card._programLabel("dishcare_dishwasher_program_super_hot"), "super hot");
  assert.equal(card._programLabel(""), "Kein Programm gewählt");

  card._hass.states["select.dishwasher_selected"] = entityState("unavailable");
  assert.equal(card._program(), "");
});

test("formats valid finish times and rejects invalid values", () => {
  const entities = { finish: "sensor.dishwasher_finish" };
  const card = createCard({
    entities,
    states: {
      "sensor.dishwasher_finish": entityState("2026-06-25T18:30:00Z"),
    },
  });

  assert.match(card._finish(), /^\d{2}:\d{2}$/);

  for (const value of ["none", "unknown", "invalid-date"]) {
    card._hass.states["sensor.dishwasher_finish"] = entityState(value);
    assert.equal(card._finish(), "");
  }
});

test("maps door states and escapes HTML", () => {
  const entities = { door: "sensor.dishwasher_door" };
  const card = createCard({
    entities,
    states: { "sensor.dishwasher_door": entityState("open") },
  });

  assert.deepEqual(card._door(), {
    label: "Tür offen",
    icon: "mdi:door-open",
    tone: "warning",
  });

  card._hass.states["sensor.dishwasher_door"] = entityState("locked");
  assert.equal(card._door().tone, "good");

  card._hass.states["sensor.dishwasher_door"] = entityState("closed");
  assert.equal(card._door().tone, "muted");

  assert.equal(card._escape(`<>&"'`), "&lt;&gt;&amp;&quot;&#039;");
});

test("creates a state signature including select options", () => {
  const entities = { selectedProgram: "select.dishwasher_selected" };
  const card = createCard({
    entities,
    states: {
      "select.dishwasher_selected": entityState("eco", {
        options: ["eco", "auto"],
      }),
    },
  });

  assert.equal(
    card._stateSignature(),
    JSON.stringify({ selectedProgram: ["eco", ["eco", "auto"]] }),
  );
});

test("renders loading, missing and populated card states", () => {
  const card = new DishwasherCard();
  card._config = {
    title: "Test dishwasher",
    show_program: true,
    show_delay: true,
    show_options: true,
  };

  card._render();
  assert.match(card.shadowRoot.innerHTML, /Geschirrspüler wird geladen/);

  card._hass = createHass({}, "de");
  card._entities = {};
  card._render();
  assert.match(card.shadowRoot.innerHTML, /Keine Home-Connect-Entitäten gefunden/);

  card._entities = {
    connectivity: "binary_sensor.dishwasher_connectivity",
    remoteStart: "switch.dishwasher_remote",
    door: "sensor.dishwasher_door",
    operation: "sensor.dishwasher_operation",
    progress: "sensor.dishwasher_progress",
    activeProgram: "sensor.dishwasher_active",
    selectedProgram: "select.dishwasher_selected",
    delay: "number.dishwasher_delay",
    hygiene: "switch.dishwasher_hygiene",
    stop: "button.dishwasher_stop",
  };
  card._hass = createHass({
    "binary_sensor.dishwasher_connectivity": entityState("on"),
    "switch.dishwasher_remote": entityState("on"),
    "sensor.dishwasher_door": entityState("closed"),
    "sensor.dishwasher_operation": entityState("run"),
    "sensor.dishwasher_progress": entityState("55"),
    "sensor.dishwasher_active": entityState(
      "dishcare_dishwasher_program_eco_50",
    ),
    "select.dishwasher_selected": entityState(
      "dishcare_dishwasher_program_eco_50",
      { options: ["dishcare_dishwasher_program_eco_50"] },
    ),
    "number.dishwasher_delay": entityState("0"),
    "switch.dishwasher_hygiene": entityState("on"),
    "button.dishwasher_stop": entityState("unknown"),
  });
  card._render();

  assert.match(card.shadowRoot.innerHTML, /Test dishwasher/);
  assert.match(card.shadowRoot.innerHTML, /55%/);
  assert.match(card.shadowRoot.innerHTML, /Eco 50°/);
  assert.match(card.shadowRoot.innerHTML, /Hygiene\+/);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /data-action="start"/, "no Start button while a programme runs");
});

test("finds the start button by domain, never the remote-start sensor", async () => {
  const card = createCard({ language: "en-US" });
  card._config.device_id = "dev";
  card._hass = createHass({});
  card._hass.callWS = async () => [
    { ei: "binary_sensor.dishwasher_remote_start", di: "dev", pl: "homeconnect_ws" },
    { ei: "button.dishwasher_start", di: "dev", pl: "homeconnect_ws" },
    { ei: "switch.dishwasher_speed_on_demand", di: "dev", pl: "homeconnect_ws" },
  ];
  await card._discover();
  assert.equal(card._entities.start, "button.dishwasher_start");
  assert.equal(card._entities.remoteStart, "binary_sensor.dishwasher_remote_start");
  assert.equal(card._entities.varioSpeed, "switch.dishwasher_speed_on_demand");
});

test("takes the Extra Dry programme option, not the Extra Dry device setting", async () => {
  const card = createCard({ language: "en-US" });
  card._config.device_id = "dev";
  card._hass = createHass({});
  card._hass.callWS = async () => [
    { ei: "switch.dishwasher_extra_dry", di: "dev", pl: "homeconnect_ws", tk: "switch_extra_dry", ec: 0 },
    { ei: "switch.dishwasher_extra_dry_2", di: "dev", pl: "homeconnect_ws", tk: "switch_extra_dry_option" },
  ];
  await card._discover();
  assert.equal(card._entities.extraDry, "switch.dishwasher_extra_dry_2");
});

test("supports current Home Connect Local program identifiers", () => {
  const card = createCard({ language: "en-US" });

  assert.equal(card._programLabel("favorite_001"), "Favorite");
  assert.equal(card._programLabel("dishcare_dishwasher_program_auto2"), "Auto");
  assert.equal(card._programLabel("dishcare_dishwasher_program_eco50"), "Eco 50°");
  assert.equal(card._programLabel("dishcare_dishwasher_program_intensiv70"), "Intensive 70°");
  assert.equal(card._programLabel("dishcare_dishwasher_program_machinecare"), "Machine Care");
  assert.equal(card._programLabel("dishcare_dishwasher_program_prerinse"), "Pre Rinse");
  assert.equal(card._programLabel("dishcare_dishwasher_program_quick65"), "Quick 65°");
});

test("normalizes binary door states from Home Connect Local", () => {
  const entities = { door: "binary_sensor.dishwasher_door" };
  const card = createCard({
    language: "en-US",
    entities,
    states: { "binary_sensor.dishwasher_door": entityState("on") },
  });

  assert.equal(card._door().label, "Door open");
  card._hass.states["binary_sensor.dishwasher_door"] = entityState("off");
  assert.equal(card._door().label, "Door closed");
});

test("formats remaining time and calculates a finish fallback", () => {
  const entities = { remainingTime: "sensor.dishwasher_remaining_program_time" };
  const card = createCard({
    language: "en-US",
    entities,
    states: {
      "sensor.dishwasher_remaining_program_time": entityState("3.75", {
        unit_of_measurement: "h",
      }),
    },
  });

  assert.equal(card._remaining(), "3 h 45 min");
  assert.match(card._finish(), /^\d{2}:\d{2}$/);

  card._hass.states["sensor.dishwasher_remaining_program_time"] = entityState("13500", {
    unit_of_measurement: "s",
  });
  assert.equal(card._remaining(), "3 h 45 min");
});

test("renders Home Connect Local maintenance statuses only when enabled", () => {
  const entities = {
    salt: "sensor.dishwasher_salt",
    rinseAid: "sensor.dishwasher_rinse_aid",
    smartFilter: "binary_sensor.dishwasher_smart_filter_cleaning",
    machineCareRemainingRuns: "sensor.dishwasher_machinecare_remaining_runs",
  };
  const states = {
    "sensor.dishwasher_salt": entityState("nearly_empty"),
    "sensor.dishwasher_rinse_aid": entityState("full"),
    "binary_sensor.dishwasher_smart_filter_cleaning": entityState("on"),
    "sensor.dishwasher_machinecare_remaining_runs": entityState("28"),
  };

  const hidden = createCard({ language: "en-US", entities, states });
  assert.equal(hidden._maintenance(), "");

  const card = createCard({
    language: "en-US",
    entities,
    states,
    config: { show_maintenance: true },
  });
  const html = card._maintenance();
  assert.match(html, /Maintenance/);
  assert.match(html, /Refill soon/);
  assert.match(html, /Clean filter/);
  assert.match(html, />28 runs left</);
});

test("hides options the dishwasher cannot use right now, but lets Silence on demand be armed", () => {
  const entities = { extraDry: "switch.dishwasher_extra_dry", silence: "switch.dishwasher_silence_on_demand", varioSpeed: "switch.dishwasher_speed_on_demand" };
  const states = {
    "switch.dishwasher_extra_dry": entityState("off"),
    "switch.dishwasher_silence_on_demand": entityState("unavailable"),
    "switch.dishwasher_speed_on_demand": entityState("unavailable"),
  };
  const store = new Map();
  globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  const card = createCard({ language: "en-US", entities, states });
  assert.match(card._optionControls(), /Extra Dry/);
  assert.doesNotMatch(card._optionControls(), /Speed/);
  assert.match(card._optionControls(), /data-arm="silence"/);
  card._setArmed("silence", true);
  assert.match(card._optionControls(), /active armed.*at start/);

  const calls = [];
  card._service = async (...args) => calls.push(args);
  states["switch.dishwasher_silence_on_demand"] = entityState("off");
  card._applyArmed();
  assert.deepEqual(calls, [["switch", "turn_on", { entity_id: "switch.dishwasher_silence_on_demand" }]]);
  assert.equal(card._armed("silence"), false);
  delete globalThis.localStorage;
});

test("includes Extra Dry in program option controls", () => {
  const entities = { extraDry: "switch.dishwasher_extra_dry_option" };
  const states = { "switch.dishwasher_extra_dry_option": entityState("on") };
  const card = createCard({ language: "en-US", entities, states });

  assert.match(card._optionControls(), /Extra Dry/);
  assert.match(card._optionControls(), /active/);
});

test("puts maintenance items that need attention first, under a summary badge", () => {
  const entities = {
    salt: "sensor.dishwasher_salt",
    rinseAid: "sensor.dishwasher_rinse_aid",
    smartFilter: "binary_sensor.dishwasher_smart_filter_cleaning",
  };
  const states = {
    "sensor.dishwasher_salt": entityState("empty"),
    "sensor.dishwasher_rinse_aid": entityState("full"),
    "binary_sensor.dishwasher_smart_filter_cleaning": entityState("off"),
  };
  const card = createCard({ language: "en-US", entities, states, config: { show_maintenance: true } });
  const html = card._maintenance();
  assert.match(html, /mnt-badge bad">1 need attention</);
  assert.match(html, /mnt-grid"[^>]*><button class="mnt-tile bad" data-info="salt"/);
  assert.match(html, /mnt-tile good" data-info="rinseAid"/);
  assert.match(html, /1 need attention/);

  states["sensor.dishwasher_salt"] = entityState("full");
  const ok = createCard({ language: "en-US", entities, states, config: { show_maintenance: true } });
  assert.match(ok._maintenance(), /All OK/);
});

test("shows running time, total and a time bar while a programme runs", () => {
  const entities = {
    operation: "sensor.dishwasher_operation_state",
    progress: "sensor.dishwasher_program_progress",
    remainingTime: "sensor.dishwasher_remaining_program_time",
  };
  const states = {
    "sensor.dishwasher_operation_state": entityState("run"),
    "sensor.dishwasher_program_progress": entityState("25"),
    "sensor.dishwasher_remaining_program_time": entityState("3", { unit_of_measurement: "h" }),
  };
  const card = createCard({ language: "en-US", entities, states });
  const timing = card._timing();
  assert.equal(card._formatDuration(timing.elapsed), "1 h 00 min");
  assert.equal(card._formatDuration(timing.total), "4 h 00 min");
  assert.equal(timing.ratio, 0.25);

  states["sensor.dishwasher_operation_state"] = entityState("ready");
  assert.equal(createCard({ language: "en-US", entities, states })._timing(), null);
});

test("shows the maker's logo shipped with the card or configured, else its name on a badge", () => {
  const card = createCard({ language: "en-US", entities: { operation: "sensor.dishwasher_operation_state" }, states: { "sensor.dishwasher_operation_state": entityState("ready") } });
  card._config.device_id = "dev";
  card._hass.devices = { dev: { manufacturer: "Bosch", model: "Dishwasher" } };
  assert.match(card._badge(), /<span class="badge img"><img src="data:image\/webp;base64,[^"]+" alt="Bosch">/);
  card._hass.devices.dev.manufacturer = "Miele";
  assert.match(card._badge(), /class="badge"[^>]*>MIELE</);
  card._config.logo = "none";
  assert.equal(card._badge(), "");
  card._hass.devices.dev.manufacturer = "Bosch";
  card._config.logo = "/local/logos/bosch.webp";
  assert.match(card._badge(), /<img src="\/local\/logos\/bosch.webp" alt="Bosch">/);
});

test("shows water and energy forecasts with bars, without the run count", () => {
  const entities = { waterForecast: "sensor.dishwasher_water_forecast", energyForecast: "sensor.dishwasher_energy_forecast", startCount: "sensor.dishwasher_start_count" };
  const states = {
    "sensor.dishwasher_water_forecast": entityState("50.0", { unit_of_measurement: "%" }),
    "sensor.dishwasher_energy_forecast": entityState("55.0", { unit_of_measurement: "%" }),
    "sensor.dishwasher_start_count": entityState("162"),
  };
  const html = createCard({ language: "en-US", entities, states })._stats();
  assert.match(html, /Water<\/span><b>50%<\/b><i class="bar"><i style="width:50%">/);
  assert.match(html, /Energy<\/span><b>55%<\/b>/);
  assert.doesNotMatch(html, /Runs/, "no run count with the stats");
});

test("maintenance has no run-count tile", () => {
  const entities = { startCount: "sensor.dishwasher_start_count", machineCareRemainingRuns: "sensor.dishwasher_machinecare_remaining_runs" };
  const states = { "sensor.dishwasher_start_count": entityState("162"), "sensor.dishwasher_machinecare_remaining_runs": entityState("28") };
  const html = createCard({ language: "en-US", entities, states, config: { show_maintenance: true } })._maintenance();
  assert.match(html, /data-info="machineCareRemainingRuns"[^>]*title="Machine Care: 28 runs left"/);
  assert.doesNotMatch(html, /startCount|>162</);
});

test("merges the maintenance entities that report the same job into one tile each", () => {
  // The real set a Bosch dishwasher exposes through Home Connect: 7 maintenance entities.
  const entities = {
    salt: "sensor.dishwasher_salt",
    rinseAid: "sensor.dishwasher_rinse_aid",
    smartFilter: "binary_sensor.dishwasher_smart_filter_cleaning",
    machineCare: "binary_sensor.dishwasher_machine_care",
    machineCareFilter: "binary_sensor.dishwasher_machinecare_and_filter",
    checkFilter: "binary_sensor.dishwasher_check_filter_system",
    heaterCalcified: "binary_sensor.dishwasher_water_heater_calcified",
    machineCareRemainingRuns: "sensor.dishwasher_machinecare_remaining_runs",
  };
  const states = {
    "sensor.dishwasher_salt": entityState("full"),
    "sensor.dishwasher_rinse_aid": entityState("full"),
    "binary_sensor.dishwasher_smart_filter_cleaning": entityState("off"),
    "binary_sensor.dishwasher_machine_care": entityState("off"),
    "binary_sensor.dishwasher_machinecare_and_filter": entityState("off"),
    "binary_sensor.dishwasher_check_filter_system": entityState("off"),
    "binary_sensor.dishwasher_water_heater_calcified": entityState("off"),
    "sensor.dishwasher_machinecare_remaining_runs": entityState("30"),
  };
  const card = createCard({ language: "en-US", entities, states, config: { show_maintenance: true } });
  const html = card._maintenance();
  const tiles = html.match(/class="mnt-tile/g) || [];
  assert.equal(tiles.length, 5, "salt, rinse aid, machine care, filter, water heater");
  assert.equal((html.match(/mnt-name">Machine Care</g) || []).length, 1);
  assert.equal((html.match(/mnt-name">Filter</g) || []).length, 1);
  assert.match(html, /mnt-state">30 runs left</);
  assert.match(html, /--mnt-cols:5;--mnt-cols-narrow:3/);
  assert.match(html, /All OK/);

  // A reminder from either filter entity flags the single filter tile; the merged tile opens that entity.
  states["binary_sensor.dishwasher_check_filter_system"] = entityState("on");
  states["binary_sensor.dishwasher_machinecare_and_filter"] = entityState("on");
  const flagged = createCard({ language: "en-US", entities, states, config: { show_maintenance: true } })._maintenance();
  assert.match(flagged, /mnt-badge warning">2 need attention</);
  assert.match(flagged, /class="mnt-tile warning" data-info="machineCareFilter"[^>]*title="Machine Care: Maintenance needed"/);
  assert.match(flagged, /class="mnt-tile warning" data-info="checkFilter"[^>]*title="Filter: Check filter"/);
});

test("the maintenance row sizes its columns to the number of tiles", () => {
  const entities = { salt: "sensor.dishwasher_salt", rinseAid: "sensor.dishwasher_rinse_aid" };
  const states = { "sensor.dishwasher_salt": entityState("full"), "sensor.dishwasher_rinse_aid": entityState("full") };
  const card = createCard({ language: "en-US", entities, states, config: { show_maintenance: true } });
  assert.match(card._maintenance(), /--mnt-cols:2;--mnt-cols-narrow:2/);
  card._render();
  const css = card.shadowRoot.innerHTML;
  assert.match(css, /\.mnt-grid\{display:grid;grid-template-columns:repeat\(var\(--mnt-cols,4\),minmax\(0,1fr\)\)/);
  assert.match(css, /@container\(max-width:340px\)\{\.mnt-grid\{grid-template-columns:repeat\(var\(--mnt-cols-narrow,2\),minmax\(0,1fr\)\)\}\}/);
});

test("the Start / Power on button is an outline, not a filled glowing button, while the dishwasher is idle", () => {
  const card = createCard({ language: "en-US" });
  card._render();
  const css = card.shadowRoot.innerHTML;
  assert.match(css, /\.action\.start\{background:transparent;color:var\(--accent\);border:1px solid/);
  assert.doesNotMatch(css, /\.action\.start\{background:var\(--accent\)/);
});

test("no separate running button while a programme runs; idle shows the start outline", () => {
  const entities = { operation: "sensor.dishwasher_operation_state", start: "button.dishwasher_start" };
  const states = { "sensor.dishwasher_operation_state": entityState("run"), "button.dishwasher_start": entityState("2026-11-30T08:00:00+00:00") };
  const card = createCard({ language: "en-US", entities, states });
  card._render();
  const html = card.shadowRoot.innerHTML;
  // While running the ring already shows the state and time, so no separate start/running button.
  assert.doesNotMatch(html, /class="action start on"/);
  assert.doesNotMatch(html, /data-action="start"/);

  states["sensor.dishwasher_operation_state"] = entityState("ready");
  const idle = createCard({ language: "en-US", entities, states });
  idle._render();
  assert.match(idle.shadowRoot.innerHTML, /<button class="action start" data-action="start">/);
});

test("progress falls back to a time estimate when the sensor reports none", () => {
  const entities = { operation: "sensor.dishwasher_operation_state", progress: "sensor.dishwasher_progress", remainingTime: "sensor.dishwasher_remaining" };
  // Operation has been running for 30 min; 30 min remain; Home Connect reports 0% (e.g. Machine Care).
  const started = new Date(Date.now() - 30 * 60 * 1000).toISOString();
  const states = {
    "sensor.dishwasher_operation_state": { state: "run", attributes: {}, last_changed: started },
    "sensor.dishwasher_progress": entityState("0", { unit_of_measurement: "%" }),
    "sensor.dishwasher_remaining": entityState("30", { unit_of_measurement: "min" }),
  };
  const card = createCard({ language: "en-US", entities, states });
  // ~30 of 60 minutes elapsed → about 50%.
  const pct = card._progress();
  assert.ok(pct > 40 && pct < 60, `expected a mid-run estimate, got ${pct}`);

  // A real reported percentage is used as-is.
  states["sensor.dishwasher_progress"] = entityState("73", { unit_of_measurement: "%" });
  assert.equal(card._progress(), 73);
});
