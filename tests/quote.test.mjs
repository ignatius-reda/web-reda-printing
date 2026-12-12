import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/products.ts";
import { machines } from "../src/data/machines.ts";
import { siteConfig } from "../src/data/site-config.ts";
import {
  formatQuote, initialQuote, moqNotice, prefillQuote, validateQuote, whatsappUrl,
} from "../src/lib/quote.ts";

const valid = {
  ...initialQuote,
  product: "Dus Kemasan",
  line: 4,
  paper: "18 x 12 x 6 cm, Ivory 300gsm",
  finishing: ["Pond / Die-Cut"],
  quantity: "2000",
  file: "Sudah ada file siap cetak (PDF/AI/CDR)",
  name: "Budi — Kopi Nusantara",
  notes: "Target kirim 10 hari kerja",
};

test("Pesan WhatsApp sesuai contoh lengkap SPEC 4.1 dan URL dapat didekode", () => {
  const message = formatQuote(valid);
  assert.equal(validateQuote(valid).firstError, undefined);
  assert.equal(message, `Halo Reda Printing, saya ingin minta penawaran cetak offset dengan spesifikasi berikut:

- Nama / Usaha: Budi — Kopi Nusantara
- Produk: Dus Kemasan
- Lini Warna: 4 Warna (Full Color CMYK)
- Ukuran & Bahan: 18 x 12 x 6 cm, Ivory 300gsm
- Finishing: Pond / Die-Cut
- Oplah (Qty): 2.000 pcs
- Status File: Sudah ada file siap cetak (PDF/AI/CDR)
- Catatan: Target kirim 10 hari kerja

Mohon info estimasi harga dan lama pengerjaannya. Terima kasih.`);
  const url = new URL(whatsappUrl(siteConfig.whatsappNumber, message));
  assert.match(siteConfig.whatsappNumber, /^628\d+$/);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/" + siteConfig.whatsappNumber);
  assert.deepEqual([...url.searchParams], [["text", message]]);
});

test("Validasi mengikuti urutan form dan menangani spasi serta batas karakter", () => {
  assert.deepEqual(Object.keys(validateQuote(initialQuote).errors),
    ["product", "line", "paper", "quantity", "file", "name"]);
  for (const [key, value] of Object.entries({
    product: "", line: "", paper: "  ", quantity: "", file: "", name: " A ", notes: "x".repeat(301),
  })) {
    assert.equal(validateQuote({ ...valid, [key]: value }).firstError, key);
  }
  assert.equal(validateQuote({ ...valid, finishing: [], notes: "x".repeat(300) }).firstError, undefined);
});

test("Oplah harus bilangan bulat positif, di bawah MOQ tetap bisa dikirim", () => {
  for (const quantity of ["-5", "0", "3.5", "3e2", "abc", "9007199254740992"]) {
    assert.equal(validateQuote({ ...valid, quantity }).firstError, "quantity");
  }
  for (const quantity of ["1", "50", "499", "500", "1000"]) {
    const result = validateQuote({ ...valid, quantity });
    assert.deepEqual(result.errors, {});
    assert.equal(result.warning, Number(quantity) < 500 ? moqNotice : null);
  }
});

test("CTA mesin memilih lini tanpa menghapus produk yang sudah terisi", () => {
  for (const { colors } of machines) {
    const current = { product: valid.product, line: "unsure" };
    assert.deepEqual(prefillQuote(current, { line: colors }), { product: valid.product, line: colors });
  }
});

test("Delapan produk memilih lini sesuai rekomendasi dan dapat ditimpa", () => {
  const expected = {
    "Brosur / Flyer": 4, "Katalog / Majalah": 4, "Dus Kemasan": 4, Kalender: 4,
    "Nota / Faktur NCR": 1, "Kop Surat / Amplop": 2, Formulir: 1, "Buku Teks / Modul": 1,
  };
  assert.equal(products.length, Object.keys(expected).length);
  for (const product of products) {
    const next = prefillQuote({ product: "", line: "" }, { product });
    assert.deepEqual(next, { product: product.name, line: expected[product.name] });
    assert.equal(prefillQuote(next, { line: 2 }).line, 2);
  }
});
