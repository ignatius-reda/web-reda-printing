import type { PrintAssetId } from "./gallery";

export const machines = [
  {
    colors: 1,
    label: "1 Warna",
    slot: "IMG-02",
    examples: "nota NCR, formulir, dan buku teks",
    description: "Efisien untuk cetak teks dan dokumen administrasi bervolume tinggi (nota/faktur NCR, formulir, buku teks/modul).",
    cta: "Hitung Order Lini 1 Warna",
  },
  {
    colors: 2,
    label: "2 Warna",
    slot: "IMG-03",
    examples: "kop surat, amplop, dan formulir berlogo",
    description: "Tepat untuk kebutuhan identitas kantor yang butuh 2 warna konsisten tanpa biaya plat 4 warna (kop surat, amplop, formulir berlogo).",
    cta: "Hitung Order Lini 2 Warna",
  },
  {
    colors: 4,
    label: "4 Warna (CMYK)",
    slot: "IMG-04",
    examples: "brosur, katalog, dan dus kemasan",
    description: "Untuk materi promosi dan kemasan penuh warna dengan ketajaman gradasi yang stabil dari lembar pertama sampai ribuan lembar (brosur, katalog, dus kemasan, kalender, majalah).",
    cta: "Hitung Order Lini 4 Warna",
  },
] as const satisfies readonly {
  colors: number;
  label: string;
  slot: PrintAssetId;
  examples: string;
  description: string;
  cta: string;
}[];

export type ColorLine = (typeof machines)[number]["colors"];
