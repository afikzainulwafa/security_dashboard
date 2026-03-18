/**
 * Data dummy skor per estate – selaras dengan docs/DATA_SCORING_ESTATE.md
 * Aturan: ≥90% hijau (prioritas rendah), 80–90% amber (prioritas sedang), <80% merah (prioritas tinggi).
 */

export type PrioritasScoring = 'low' | 'amber' | 'high';

export interface ScoringRow {
  item: string;
  subItem: string | null;
  pedoman: number | null;
  target: number;
  aktual: number;
  persen: number;
  prioritas: PrioritasScoring;
}

/** Aturan skor: ≥90% rendah (hijau), 80–90% sedang (amber), <80% tinggi (merah). */
export function getScoringPriority(persen: number): PrioritasScoring {
  if (persen >= 90) return 'low';
  if (persen >= 80) return 'amber';
  return 'high';
}

/** Definisi item + sub item + target dasar (skala per estate). */
const SCORING_ITEM_DEFS: { item: string; subItem: string | null; targetBase: number; pedomanBase: number | null }[] = [
  { item: 'Secoreg', subItem: null, targetBase: 1, pedomanBase: 1 },
  { item: 'Kanitpam', subItem: null, targetBase: 1, pedomanBase: 1 },
  { item: 'Satpam', subItem: 'Organik', targetBase: 20, pedomanBase: 18 },
  { item: 'Satpam', subItem: 'BMK', targetBase: 2, pedomanBase: null },
  { item: 'Satpam', subItem: 'Outsourcing (OS)', targetBase: 2, pedomanBase: null },
  { item: 'Kendaraan Patroli', subItem: 'Motor Patroli', targetBase: 2, pedomanBase: 2 },
  { item: 'Kendaraan Patroli', subItem: 'Mobil Patroli', targetBase: 1, pedomanBase: 1 },
  { item: 'Pos Jaga', subItem: 'Pos Utama', targetBase: 1, pedomanBase: 1 },
  { item: 'Pos Jaga', subItem: 'Pos Akses', targetBase: 2, pedomanBase: 2 },
  { item: 'Pos Jaga', subItem: 'Pos Pringgan', targetBase: 2, pedomanBase: 2 },
  { item: 'Pos Jaga', subItem: 'Pos Fasilitas', targetBase: 1, pedomanBase: 1 },
  { item: 'Pos Jaga', subItem: 'Pos Emplasmen', targetBase: 3, pedomanBase: 3 },
  { item: 'Pos Jaga', subItem: 'Pos Bantu', targetBase: 1, pedomanBase: 1 },
  { item: 'Parit Pengamanan', subItem: 'Parit 6 (km)', targetBase: 5, pedomanBase: 5 },
  { item: 'Parit Pengamanan', subItem: 'Parit 4 (km)', targetBase: 8, pedomanBase: 8 },
  { item: 'Parit Pengamanan', subItem: 'Parit 2 (km)', targetBase: 10, pedomanBase: 10 },
  { item: 'Portal', subItem: null, targetBase: 3, pedomanBase: 3 },
  { item: 'Rambu Peringatan', subItem: null, targetBase: 5, pedomanBase: 5 },
  { item: 'Menara Pengawas', subItem: null, targetBase: 2, pedomanBase: 2 },
  { item: 'CCTV', subItem: 'CCTV Pos Utama', targetBase: 4, pedomanBase: 4 },
  { item: 'CCTV', subItem: 'CCTV Pos Akses', targetBase: 2, pedomanBase: null },
  { item: 'CCTV', subItem: 'CCTV Fasilitas', targetBase: 2, pedomanBase: null },
  { item: 'Drone', subItem: 'Drone Surveilans', targetBase: 1, pedomanBase: 1 },
];

/** Hash sederhana dari string untuk seed deterministik. */
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * Menghasilkan data dummy skor untuk satu estate.
 * Prioritas estate dipakai agar: high = banyak merah (<80%), amber = banyak 80–90%, low = banyak hijau (≥90%).
 */
export function getScoringRowsForEstate(
  estateCode: string,
  priority: 'high' | 'amber' | 'low'
): ScoringRow[] {
  const seed = hash(estateCode);
  const rows: ScoringRow[] = [];

  // Pita persen per prioritas estate (dengan variasi per baris)
  const bandHigh = { min: 58, max: 78 };   // merah
  const bandAmber = { min: 80, max: 89 }; // amber
  const bandLow = { min: 90, max: 102 };  // hijau (boleh >100% over target)

  SCORING_ITEM_DEFS.forEach((def, index) => {
    const target = def.targetBase;
    if (target <= 0) {
      rows.push({
        item: def.item,
        subItem: def.subItem,
        pedoman: def.pedomanBase,
        target: 0,
        aktual: 0,
        persen: 0,
        prioritas: 'high',
      });
      return;
    }

    const rowSeed = (seed + index * 31) % 1000;
    let pct: number;
    if (priority === 'high') {
      pct = bandHigh.min + (rowSeed % (bandHigh.max - bandHigh.min + 1));
    } else if (priority === 'amber') {
      pct = bandAmber.min + (rowSeed % (bandAmber.max - bandAmber.min + 1));
    } else {
      pct = bandLow.min + (rowSeed % (bandLow.max - bandLow.min + 1));
    }

    const aktual = Math.round((target * pct) / 100);
    const persen = target === 0 ? 0 : Math.round((aktual / target) * 100);
    const prioritas = getScoringPriority(persen);

    rows.push({
      item: def.item,
      subItem: def.subItem,
      pedoman: def.pedomanBase,
      target,
      aktual,
      persen,
      prioritas,
    });
  });

  return rows;
}

/** Daftar item untuk referensi (judul tabel / filter). */
export const SCORING_ITEMS = SCORING_ITEM_DEFS.map((d) => ({
  item: d.item,
  subItem: d.subItem,
}));
