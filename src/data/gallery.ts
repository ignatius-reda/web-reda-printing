export const printAssets = {
  "IMG-01": { label: "Mesin Offset 4 Warna · Area Produksi", ratio: "16:10", mobileRatio: "4:3" },
  "IMG-02": { label: "Offset 1 Warna · Nota NCR", ratio: "4:3" },
  "IMG-03": { label: "Offset 2 Warna · Kop Surat", ratio: "4:3" },
  "IMG-04": { label: "Offset 4 Warna · Cek Warna CMYK", ratio: "4:3" },
  "IMG-05": { label: "Dus Kemasan · Potongan Pond", ratio: "4:3" },
  "IMG-06": { label: "Katalog · Jilid Lem Panas", ratio: "4:3" },
  "IMG-07": { label: "Nota NCR · Nomorator & Perforasi", ratio: "4:3" },
  "IMG-08": { label: "Finishing · Mesin Pond di Workshop", ratio: "3:4" },
} as const;

export type PrintAssetId = keyof typeof printAssets;

export const gallerySlots = [
  { slot: "IMG-05", caption: "Pola potong dan lipatan dus sebelum dirakit" },
  { slot: "IMG-08", caption: "Proses pond di workshop" },
  { slot: "IMG-06", caption: "Detail punggung katalog setelah dijilid" },
  { slot: "IMG-07", caption: "Nomor urut dan garis sobek nota rangkap" },
  { slot: "IMG-01", caption: "Pemeriksaan lembar cetak saat mesin berjalan" },
  { slot: "IMG-02", caption: "Konsistensi tinta pada nota satu warna" },
  { slot: "IMG-03", caption: "Registrasi dua warna pada logo dan teks" },
  { slot: "IMG-04", caption: "Pemeriksaan gradasi CMYK pada brosur" },
] as const satisfies readonly { slot: PrintAssetId; caption: string }[];
