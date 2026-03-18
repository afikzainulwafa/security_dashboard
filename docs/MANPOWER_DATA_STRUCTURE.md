# Man Power – Data Structure & Dummy Data Rules

This document describes how Man Power data is structured and how dummy data is generated so you can adjust counts or plug in real data.

---

## 1. Hierarchy (source: `hierarchicalData`)

Used across the app (Profiling, Man Power, Basic Infra, Tech Infra).

```
PSM (e.g. PSM 1, PSM 2, …)
  └── Region (e.g. SUMUT, JAMBI 1, BABEL, …)
        └── Estate (e.g. ADPE, KULE, LPYE, …)
```

- **PSM**: `code`, `name`, `priority` ('high' | 'amber' | 'low'), `metrics`, `regions[]`
- **Region**: `code`, `name`, `priority`, `metrics`, `estates[]`
- **Estate**: `code`, `name`, `priority` (drives shortage in dummy data)

In the code, `hierarchicalData` is an array of PSM objects. Counts: **7 PSMs**, **~18 regions**, **~80 estates** (exact counts are in the app).

---

## 2. Man Power data rules

| Kategori   | Level   | Rule              | Meaning |
|-----------|---------|-------------------|---------|
| **Secoreg**  | Region  | **1 per region**  | Each region has exactly 1 Secoreg (kebutuhan 1, pedoman 1, aktual 1). Not per estate. |
| **Kanitpam** | Estate  | **1 per estate**  | Each estate has 1 Kanitpam (kebutuhan 1, pedoman 1, aktual 0 or 1 by priority). |
| **Satpam**   | Estate  | Per estate        | Kebutuhan 20, Pedoman 18; aktual split Organik / BMK / BUJP, total varies by priority. |

---

## 3. Derived structures (Man Power page)

### 3.1 `mpData`

Built from `hierarchicalData`. Each **region** gets one Secoreg; each **estate** gets Kanitpam and Satpam.

```ts
// Pseudocode
mpData = hierarchicalData.map(psm => ({
  ...psm,
  regions: psm.regions.map(region => ({
    ...region,
    secoreg: { kebutuhan: 1, pedoman: 1, aktual: 1 },  // 1 per region
    estates: region.estates.map(estate => ({
      ...estate,
      mp: {
        secoreg: region.secoreg,   // same ref for whole region
        kanitpam: { kebutuhan: 1, pedoman: 1, aktual: 0 | 1 },
        satpam: { kebutuhan: 20, pedoman: 18, aktualOrganik, aktualBMK, aktualBUJP, totalAktual }
      }
    }))
  }))
}));
```

### 3.2 `allRows` (flat table rows)

One row **per estate**. Secoreg on the row is the **region’s** Secoreg (same for all estates in that region).

```ts
type MPRow = {
  psmName, psmCode, psmPriority,
  regionName, regionCode,
  estateName, estateCode, priority,
  mp: {
    secoreg:  { kebutuhan: number; pedoman: number; aktual: number };   // 1 per region
    kanitpam: { kebutuhan: number; pedoman: number; aktual: number };    // 1 per estate
    satpam:   { kebutuhan: number; pedoman: number; aktualOrganik; aktualBMK; aktualBUJP; totalAktual: number };
  };
};
```

### 3.3 Summary totals (top cards)

- **Secoreg**: Count **distinct regions** in the current filter (each region = 1).  
  `totSec.k = totSec.p = totSec.a = uniqueRegionCount`
- **Kanitpam**: Sum over **estates** (kebutuhan, pedoman, aktual).
- **Satpam**: Sum over **estates** (kebutuhan, pedoman, organik/bmk/bujp, total).

### 3.4 Bar chart “Komposisi per PSM / Region / Estate”

- **Secoreg**:  
  - Per **PSM**: sum = number of **regions** in that PSM (1 per region).  
  - Per **Region**: 1 per region.  
  - Per **Estate**: 0 (Secoreg is not per estate).
- **Kanitpam / Satpam**: Sum over estates in each group as before.

### 3.5 Table (Tabel Rincian)

- **Secoreg**: Shown **once per region** with `rowSpan` (first row of the region). Three columns: Pedoman, Kebutuhan, Aktual (all 1).
- **Kanitpam**: One set of columns **per estate** (Pedoman, Kebutuhan, Aktual).
- **Satpam**: One set **per estate** (Pedoman, Kebutuhan, Aktual Organik/BMK/BUJP, Total Aktual).

---

## 4. Dummy data – how counts are chosen

### Secoreg

- **Always** `{ kebutuhan: 1, pedoman: 1, aktual: 1 }` per region. No variation in dummy data.

### Kanitpam (1 per estate)

- `kebutuhan: 1`, `pedoman: 1`.
- `aktual`: **0** if estate `priority === 'high'` (shortage), **1** otherwise.

So:

- **Total Kanitpam** = number of estates (kebutuhan = pedoman = estate count).
- **Aktual** = number of estates with non‑high priority (high = shortage).

### Satpam (per estate)

- `kebutuhan: 20`, `pedoman: 18`.
- Aktual (Organik / BMK / BUJP) by estate priority:

| Priority | Organik | BMK | BUJP | Total |
|----------|---------|-----|------|-------|
| high     | 14      | 2   | 1    | 17    |
| amber    | 16      | 1   | 1    | 18    |
| low      | 18      | 1   | 1    | 20    |

So high-priority estates are below kebutuhan (20), amber at 18, low at 20.

---

## 5. Example aggregate counts (all filters = ALL)

Approximate, from the current hierarchy:

- **Regions**: ~18 → **Secoreg** totSec ≈ 18/18/18 (100%).
- **Estates**: ~80 → **Kanitpam** totKan ≈ 80/80/(80 − number of high estates).
- **Satpam** totSat: sum of all estate Satpam (e.g. total kebutuhan ≈ 80×20 = 1600; total aktual depends on priority mix).

You can measure exact numbers in the app (top cards and table) or by logging `allRows.length`, `uniqueRegionCodes.size`, and sums in the Man Power block.

---

## 6. Where to change dummy data in code

- **File**: `src/app/App.tsx`
- **Block**: `activePage === 'manpower'`
- **Build**: Search for `const mpData = hierarchicalData.map(psm => ({` and the `secoreg` / `kanitpam` / `satpam` assignments per region/estate.

To plug in real data:

- Replace or feed `mpData` from an API (keeping the same shape: PSM → Region → Estate, with `secoreg` per region and `mp` per estate).
- Keep **Secoreg** at region level (1 per region) and **Kanitpam** at estate level (1 per estate) so totals and table rowSpan stay correct.
