import type { ColorLine } from "./machines";

export const productCategories = {
  promotion: "4 Warna / Promosi & Kemasan",
  administration: "1–2 Warna / Administrasi & Buku",
} as const;

type Product = {
  name: string;
  category: keyof typeof productCategories;
  recommendedLine: ColorLine;
  description: string;
  presets: readonly string[];
};

export const products = [
  {
    name: "Brosur / Flyer",
    category: "promotion",
    recommendedLine: 4,
    presets: ["A5, Art Paper 120gsm", "A4, Art Paper 150gsm"],
    description: "Lembar promosi dengan foto dan gradasi warna.",
  },
  {
    name: "Katalog / Majalah",
    category: "promotion",
    recommendedLine: 4,
    presets: ["A4, Art Paper 150gsm", "A5, Art Paper 120gsm"],
    description: "Halaman penuh warna dengan pilihan jilid lem panas atau jahit kawat.",
  },
  {
    name: "Dus Kemasan",
    category: "promotion",
    recommendedLine: 4,
    presets: ["Ivory 300gsm", "Art Carton 260gsm", "Duplex"],
    description: "Kemasan produk dengan potongan pond sesuai pola lipatan.",
  },
  {
    name: "Kalender",
    category: "promotion",
    recommendedLine: 4,
    presets: ["A4, Art Carton 260gsm", "A3, Art Carton 310gsm"],
    description: "Cetak foto, logo, dan penanggalan dalam warna penuh.",
  },
  {
    name: "Nota / Faktur NCR",
    category: "administration",
    recommendedLine: 1,
    presets: ["A5, NCR 2 ply", "A5, NCR 3 ply", "F4, NCR 4 ply"],
    description: "Nota rangkap dengan pilihan nomorator dan perforasi.",
  },
  {
    name: "Kop Surat / Amplop",
    category: "administration",
    recommendedLine: 2,
    presets: ["A4, HVS 80gsm", "F4, HVS 100gsm"],
    description: "Cetak logo dan identitas kantor dalam dua warna.",
  },
  {
    name: "Formulir",
    category: "administration",
    recommendedLine: 1,
    presets: ["F4, HVS 70gsm", "A4, HVS 80gsm"],
    description: "Satu warna untuk teks dan tabel, atau dua warna untuk formulir berlogo.",
  },
  {
    name: "Buku Teks / Modul",
    category: "administration",
    recommendedLine: 1,
    presets: ["A5, HVS 70gsm", "A4, HVS 80gsm"],
    description: "Halaman isi buku dan modul yang didominasi teks.",
  },
] as const satisfies readonly Product[];

export const customProduct = "Lainnya (Custom)";
