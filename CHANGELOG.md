# Changelog

## 0.6.9 — 2026-12-03

### Patch Changes

- **One look with the author's other cards:** hover is a soft glow in the card's colour with a light fill, a selected chip is a light tint and ring in that colour, the header (logo corners, title and status sizes) and the keyboard focus ring are the same as on the other cards. Hover rules that the shared style already covered were removed.

## 0.6.8 — 2026-12-02

### Patch Changes

- **Lighter label fitting:** the label check now looks only at labels (from a cached style check) before measuring anything, so a redraw no longer reads the size of every element in the card.

## 0.6.6 — 2026-12-02

### Patch Changes

- **Faster redraws:** labels are measured again only when something about them changed (a new label or one that would be cut), not on every update, so the card redraws about three times faster and the dashboard stays smooth.
- **No grow-then-shrink on load:** labels fit at once when the dashboard lays the card out or the font finishes loading, before anything is drawn.
- **Header parts open their entities:** the operation state and the programme under the name each open their own entity.
- **Logo opens the device page:** tapping the logo opens the dishwasher's page in Settings.

## 0.6.2 — 2026-12-02

### Patch Changes

- **Hover, like the author's other cards:** every button, chip, tile and the machine picture glow softly with a ring in the card's accent colour when the mouse is over them.
- **Labels fit:** a label that would be cut with "…" on a narrow card shrinks a little instead (down to 75% of its size).

## 0.6.1 — 2026-12-01

### Patch Changes

- **One maintenance tile per job:** Home Connect reports some maintenance jobs through several entities, so the same job showed up more than once. Machine Care, the combined Machine Care & Filter reminder and the runs-left counter are now one **Machine Care** tile (it shows the runs left, or the reminder when one is on), and Smart Filter and Check Filter System are now one **Filter** tile. A Bosch dishwasher goes from 8 tiles to 5. Each entity still counts: the tile warns when any of them does and opens the one that needs attention.
- **Maintenance row fits the card:** the tiles split the row evenly by how many there are, and on a narrow card more than three tiles wrap into two balanced rows, so the row never runs past the card's width.

## 0.6.0 — 2026-12-01

### Minor Changes

- **Progress ring works for every programme:** when Home Connect reports no progress percentage (for example Machine Care), the ring and the percentage now fill from a time-based estimate (elapsed vs. remaining) instead of staying at 0%. Programmes that do report progress are unchanged.
- **No duplicate running button:** while a programme runs the card no longer shows a separate filled "Running" button; the ring already shows the state and time, and Stop program remains for stopping the cycle.


## 0.5.5 — 2026-11-30

### Patch Changes

- **Main button follows the dishwasher:** while a programme runs it is filled with the accent colour and glows, and shows the state (Running, Paused, Delayed start); tapping it opens the operation state. While the dishwasher is idle it stays a thin outline (Power on / Start). Both light up on hover.

## 0.5.4 — 2026-11-30

### Patch Changes

- **Start / Power on button:** a thin outline in the accent colour instead of a filled, glowing button, so it no longer glows all the time while the dishwasher is idle. It still lights up on hover.

## 0.5.3 — 2026-11-30

### Patch Changes

- **Logo:** the Bosch logo ships inside the card and shows for Bosch dishwashers without a `logo` setting or an image file on Home Assistant. `logo: none` hides it and `logo: <url>` shows another logo; other makers still get their name on a coloured badge.
- **Maintenance:** the run count tile is gone; *Runs until Machine Care* stays.

## 0.5.2 — 2026-11-30

### Patch Changes

- **Hover and press:** buttons react like the other cards on the dashboard. Pills, option chips, stats and maintenance tiles get a soft shadow with a thin accent ring on hover; Start (and Stop) glow in their colour; every button presses in slightly when clicked.

## 0.5.1 — 2026-11-29

### Patch Changes

- **Layout:** one column in the same style as the other cards: a header with a logo tile (`logo`), the model and the state, and an Online/Offline pill; then the dishwasher, water and energy use, and an open ring with a countdown clock and the progress; door and remote-start status; *Program · Start delay* and *Options* sections; the Start button; and maintenance.
- **Photo:** `image` shows a photo of the dishwasher instead of the drawing.
- **Options:** only options the dishwasher offers are shown. *Silence on demand* can be chosen before a programme starts and switches on as soon as the dishwasher allows it.
- **More sensors:** salt, rinse aid, water and energy forecast, and the run count (in maintenance).
- **Maintenance:** small tiles, those that need attention first, with a "need attention" summary.
- **Lists:** the programme list opens in the dark or light colours of Home Assistant's current mode, so its options are always readable.
- **Home Connect Local:** options are found by their translation keys, so like-named entities are no longer mixed up.

## 0.5.0 — 2026-11-29

First release of this maintained fork of derliebemarcus/homeassistant_custom_dishwasher_card (0.4.2).

### Minor Changes

- **Home Connect Local:** entities from the Home Connect Local (`homeconnect_ws`) integration are found on the device as well as the built-in Home Connect ones, including writable options.
- **Maintenance:** optional (`show_maintenance: true`) — salt, rinse aid, smart filter, Machine Care, Machine Care & filter, filter system, water heater and runs until Machine Care, as one compact row of state-coloured tiles with an attention summary.
- **Running programme:** running time, remaining and total programme time with a thin time bar while a programme runs.
- **Start delay** presets as a segmented bar; hover shadows.
- **Visual card editor:** pick the dishwasher device, title, accent colour and which sections to show, and optionally override any single entity. Entities set by hand now override the ones found on the device instead of turning device discovery off.

## 0.4.2

### Patch Changes

- 8d17115: Use Jenkins and Changesets for card releases.

All notable changes to this project are documented in this file.

## [0.4.1](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/compare/v0.4.0...v0.4.1) (2026-07-01)

### Miscellaneous Chores

- release migrated card baseline ([#23](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/issues/23)) ([070fd15](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/commit/070fd154fb35145a42f8f6133272e97837f7e764))

## [0.4.0](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/compare/v0.3.0...v0.4.0) (2026-06-27)

### Features

- **ci:** add Jenkins card quality gate ([#9](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/issues/9)) ([8cbf096](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/commit/8cbf09629d6ecda19cf18029b07893fddcd09832))

## [0.3.0](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/compare/v0.2.0...v0.3.0) (2026-06-27)

### Features

- add Home Assistant card picker suggestions ([#14](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/issues/14)) ([f771ac2](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/commit/f771ac28bcc6c578addc90ab4dbc97035fac1891))

## [0.2.0](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/compare/v0.1.2...v0.2.0) (2026-06-26)

### Features

- add Home Assistant card picker suggestions ([38ea65a](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/commit/38ea65a19ffcc346b2dbbacf237512107bdfd407))
- add Home Assistant card picker suggestions ([a96668a](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/commit/a96668a7e1624ec61ecb4a200475fc61c57a3b78))

## [0.1.2](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/compare/v0.1.1...v0.1.2) (2026-06-25)

### Bug Fixes

- **ci:** quote release label condition ([56f07da](https://github.com/derliebemarcus/homeassistant_custom_dishwasher_card/commit/56f07da7b71a3a980efd51f3002346f6d14cd0c8))

## [0.1.1] - 2026-06-24

### Changed

- Prepared the repository and release metadata for submission to the default HACS store.

## [0.1.0] - 2026-06-24

### Added

- Initial standalone Home Connect dishwasher card
- Automatic entity discovery by Home Assistant device ID
- Programme, progress, finish-time and device-status display
- Programme selection, delay presets and option controls
- HACS packaging, Jenkins pipeline and GitHub Actions validation
