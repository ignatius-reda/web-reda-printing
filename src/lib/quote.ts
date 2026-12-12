import type { ColorLine } from "../data/machines";
import type { products, customProduct } from "../data/products";

export const colorLabels = {
  1: "1 Warna",
  2: "2 Warna",
  4: "4 Warna (Full Color CMYK)",
  unsure: "Belum Yakin (Minta Rekomendasi)",
} as const;

export const fileStatuses = [
  "Sudah ada file siap cetak (PDF/AI/CDR)",
  "Ada desain, perlu dicek dulu",
  "Belum ada desain",
] as const;

export const finishingOptions = [
  "Pond / Die-Cut", "Jilid Lem Panas", "Jilid Jahit Kawat",
  "Nomorator", "Perforasi", "Potong Sisir / Rapi Saja",
] as const;

export const moqNotice = "Info MOQ: Cetak offset umumnya mulai hemat di 500–1.000 pcs karena biaya plat awal. Jika kebutuhan Anda khusus (mis. buku tebal/kalender), silakan tetap lanjut kirim ke WA untuk kami cek.";

type Product = (typeof products)[number];
export type Selection = {
  product: Product["name"] | typeof customProduct | "";
  line: keyof typeof colorLabels | "";
};
export type Prefill = { product: Product } | { line: ColorLine };

export function prefillQuote(current: Selection, choice: Prefill): Selection {
  if ("line" in choice) return { ...current, line: choice.line };
  return { product: choice.product.name, line: choice.product.recommendedLine };
}

export type Quote = Selection & {
  paper: string;
  finishing: (typeof finishingOptions)[number][];
  quantity: string;
  file: (typeof fileStatuses)[number] | "";
  name: string;
  notes: string;
};

export const initialQuote: Quote = {
  product: "", line: "", paper: "", finishing: [], quantity: "", file: "", name: "", notes: "",
};

export type QuoteErrors = Partial<Record<keyof Quote, string>>;

export function parseQuantity(raw: string) {
  const value = Number(raw);
  return /^\d+$/.test(raw) && Number.isSafeInteger(value) && value > 0 ? value : null;
}

export function validateQuote(quote: Quote) {
  const errors: QuoteErrors = {};
  const quantity = parseQuantity(quote.quantity);
  if (!quote.product) errors.product = "Pilih jenis produk yang ingin dicetak.";
  if (!quote.line) errors.line = "Pilih lini warna atau minta rekomendasi.";
  if (!quote.paper.trim()) errors.paper = "Isi ukuran dan bahan kertas.";
  if (!quantity) errors.quantity = "Masukkan oplah berupa angka bulat minimal 1 pcs.";
  if (!quote.file) errors.file = "Pilih status file desain.";
  if (quote.name.trim().length < 2) errors.name = "Isi nama atau nama usaha minimal 2 karakter.";
  if (quote.notes.length > 300) errors.notes = "Catatan maksimal 300 karakter.";

  return {
    errors,
    firstError: Object.keys(errors)[0] as keyof Quote | undefined,
    warning: quantity !== null && quantity < 500 ? moqNotice : null,
  };
}

const idNumber = new Intl.NumberFormat("id-ID");

export function formatQuote(quote: Quote) {
  const quantity = parseQuantity(quote.quantity);
  return [
    "Halo Reda Printing, saya ingin minta penawaran cetak offset dengan spesifikasi berikut:",
    "",
    `- Nama / Usaha: ${quote.name.trim() || "-"}`,
    `- Produk: ${quote.product || "-"}`,
    `- Lini Warna: ${quote.line ? colorLabels[quote.line] : "-"}`,
    `- Ukuran & Bahan: ${quote.paper.trim() || "-"}`,
    `- Finishing: ${quote.finishing.join(", ") || "-"}`,
    `- Oplah (Qty): ${quantity ? idNumber.format(quantity) + " pcs" : "-"}`,
    `- Status File: ${quote.file || "-"}`,
    `- Catatan: ${quote.notes.trim() || "-"}`,
    "",
    "Mohon info estimasi harga dan lama pengerjaannya. Terima kasih.",
  ].join("\n");
}

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
