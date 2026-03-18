# Data Skor per Estate – Skema & Aturan Prioritas

Dokumen ini mendefinisikan struktur data **Item / Sub Item** dengan kolom **Pedoman**, **Target**, dan **Aktual** per kebun (estate), serta aturan skor prioritas agar selaras dari depan (tampilan) sampai belakang (data).

---

## 1. Istilah (wording seragam Bahasa Indonesia)

| Istilah | Keterangan |
|--------|------------|
| **Item** | Kategori utama (contoh: Secoreg, Kanitpam, Satpam). |
| **Sub Item** | Rincian di bawah Item (contoh: Organik, Motor Patroli, Pos Utama). |
| **Pedoman** | Jumlah pedoman / acuan. |
| **Target** | Jumlah target yang harus dicapai. |
| **Aktual** | Jumlah realisasi saat ini. |
| **Persentase** | Aktual ÷ Target × 100%. |
| **Prioritas** | Skor berdasarkan persentase: **rendah** (hijau), **sedang** (amber), **tinggi** (merah). |

---

## 2. Aturan skor prioritas

Skor berdasarkan **persentase (Aktual vs Target)**:

| Persentase | Prioritas | Warna | Makna |
|------------|-----------|--------|--------|
| **≥ 90%** | Prioritas rendah | Hijau | Pencapaian baik, perhatian rendah. |
| **80% – &lt;90%** | Prioritas sedang | Amber | Perlu perhatian, masih di bawah target. |
| **&lt; 80%** | Prioritas tinggi | Merah | Jauh dari target; **harus diperhatikan penyebabnya**. |

Rumus: **Persentase = (Aktual ÷ Target) × 100%**.  
Jika Target = 0, nilai tidak dihitung atau ditampilkan sebagai "–".

---

## 3. Daftar Item dan Sub Item

Struktur mengikuti tabel referensi (contoh jumlah Pedoman / Target / Aktual):

| No | Item | Sub Item |
|----|------|----------|
| 1 | Secoreg | — |
| 2 | Kanitpam | — |
| 3 | Satpam | Organik |
| 4 | Satpam | BMK |
| 5 | Satpam | Outsourcing (OS) |
| 6 | Kendaraan Patroli | Motor Patroli |
| 7 | Kendaraan Patroli | Mobil Patroli |
| 8 | Pos Jaga | Pos Utama |
| 9 | Pos Jaga | Pos Akses |
| 10 | Pos Jaga | Pos Pringgan |
| 11 | Pos Jaga | Pos Fasilitas |
| 12 | Pos Jaga | Pos Emplasmen |
| 13 | Pos Jaga | Pos Bantu |
| 14 | Parit Pengamanan | Parit 6 (km) |
| 15 | Parit Pengamanan | Parit 4 (km) |
| 16 | Parit Pengamanan | Parit 2 (km) |
| 17 | Portal | — |
| 18 | Rambu Peringatan | — |
| 19 | Menara Pengawas | — |
| 20 | CCTV | CCTV Pos Utama |
| 21 | CCTV | CCTV Pos Akses |
| 22 | CCTV | CCTV Fasilitas |
| 23 | Drone | Drone Surveilans |

Satuan: umumnya **unit**, kecuali Parit Pengamanan dalam **km**.

---

## 4. Daftar kebun (estate) yang dipakai

Data dummy dibagi ke **semua estate** yang ada di hierarki aplikasi (sumber: `hierarchicalData`).  
Setiap estate punya: **kode estate**, **nama estate**, **region**, **PSM**, dan **prioritas estate** (high / amber / low) yang dipakai untuk menghasilkan variasi skor.

Daftar estate mengikuti struktur yang sama dengan halaman Man Power, Infrastruktur Dasar, dan Infrastruktur Teknologi, misalnya:

- **PSM 1**: SUMUT (ADPE, KULE, LPYE, NRME, PBNE, PHLE, PRNE), JAMBI 1 (BMRE, BGDE, BNGE, PLKE), JAMBI 2 (KILE, SAJE, SBKE, SBNE, SMKE, SMTA, SMTE)
- **PSM 2**: BABEL, LAMPUNG, PAPUA, SUMSEL 1, SUMSEL 2
- **PSM 3**: KALSEL 1, KALSEL 2, KALTIM 1, KALTIM 2
- **PSM 5**: SIAK, KAMPAR INTI, INDRAGIRI INTI, INDRAGIRI
- **PSM 6**: KALTENG 1–5, GUMAS
- **PSM 6A**: KUTAI BARAT 1, KUTAI BARAT 2
- **PSM 7**: KETAPANG 1, KETAPANG 2, SEMITAU

Total estate mengikuti jumlah di `hierarchicalData` (sekitar 80+ kebun).

---

## 5. Struktur data per estate

Untuk setiap estate, data disimpan sebagai **satu baris per (Item, Sub Item)** dengan kolom:

| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `item` | string | Nama item (Bahasa Indonesia). |
| `subItem` | string \| null | Sub item atau null jika tidak ada. |
| `pedoman` | number \| null | Jumlah pedoman; null jika tidak berlaku. |
| `target` | number | Jumlah target. |
| `aktual` | number | Jumlah aktual. |
| `persen` | number | (aktual / target) × 100; dihitung dari data. |
| `prioritas` | 'low' \| 'amber' \| 'high' | Dari aturan skor di atas. |

Contoh satu baris:

```json
{
  "item": "Pos Jaga",
  "subItem": "Pos Utama",
  "pedoman": 1,
  "target": 1,
  "aktual": 1,
  "persen": 100,
  "prioritas": "low"
}
```

---

## 6. Pembangkitan data dummy

Agar tampilan “menggambarkan” prioritas:

- **Estate prioritas tinggi (high)**  
  Banyak item dengan **persentase &lt; 80%** (merah), sehingga terlihat bahwa kebun ini perlu perhatian.

- **Estate prioritas sedang (amber)**  
  Banyak item dengan **persentase 80% – &lt;90%** (amber).

- **Estate prioritas rendah (low)**  
  Banyak item dengan **persentase ≥ 90%** (hijau).

Target per item dapat mengacu pada contoh jumlah di tabel referensi (atau diskalakan per estate). Aktual di-set agar rasio Aktual/Target masuk ke pita prioritas yang diinginkan, dengan sedikit variasi agar tidak seragam.

---

## 7. Penggunaan di aplikasi

- **Sumber daftar estate**: `hierarchicalData` di `App.tsx` (PSM → Region → Estate), sama dengan Man Power, Infrastruktur Dasar, dan Infrastruktur Teknologi.
- **Sumber nilai per estate**: modul `src/data/estateScoringDummy.ts`:
  - `getScoringRowsForEstate(estateCode, priority)` mengembalikan array baris (Item, Sub Item, Pedoman, Target, Aktual, Persen, Prioritas) untuk satu kebun.
  - `getScoringPriority(persen)` mengembalikan `'low'` | `'amber'` | `'high'` sesuai aturan skor.
- **Tampilan**: tabel atau kartu per estate/kebun dengan kolom: Item, Sub Item, Pedoman, Target, Aktual, Persentase, Prioritas (warna: hijau / amber / merah).

Contoh pemanggilan dari halaman yang memakai filter PSM/Region/Estate:

```ts
import { getScoringRowsForEstate } from '@/data/estateScoringDummy';

// Untuk setiap estate di hierarchicalData (setelah filter):
const rows = getScoringRowsForEstate(estate.code, estate.priority);
```

Dengan ini, data skor per kebun selaras dari depan (UI, filter PSM/Region/Estate) sampai belakang (struktur data dan aturan prioritas).
