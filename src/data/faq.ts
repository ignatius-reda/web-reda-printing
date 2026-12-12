import { moqGuide } from "./process";

export const faq = [
  { question: moqGuide.title, answer: moqGuide.description },
  {
    question: "Kapan saya perlu cetak 1, 2, atau 4 warna?",
    answer: "Satu warna cukup untuk teks dan nota. Dua warna cocok untuk kop surat atau formulir berlogo. Pilih empat warna (CMYK) untuk foto dan gradasi pada brosur, katalog, atau kemasan.",
  },
  {
    question: "Format file apa yang perlu saya siapkan?",
    answer: "Siapkan file PDF, AI, atau CDR. Jika gambar mencapai tepi kertas, lebihkan area gambar melewati garis potong (bleed). Kami bisa bantu cek file sebelum naik cetak.",
  },
  {
    question: "Berapa lama pengerjaannya?",
    answer: "Waktunya bergantung pada oplah, kesiapan file, dan finishing. Sertakan target tanggal saat mengirim spesifikasi agar kami bisa cek jadwal produksi.",
  },
  {
    question: "Bagaimana cara memeriksa warna sebelum cetak?",
    answer: "Sampaikan warna yang perlu diperhatikan saat konsultasi. Periksa contoh cetak (proof) dan beri persetujuan sebelum produksi dimulai.",
  },
  {
    question: "Apakah pesanan bisa dikirim ke alamat saya?",
    answer: "Sertakan kota tujuan dan jumlah pesanan saat menghubungi kami. Tim kami akan mengecek pilihan pengiriman untuk alamat Anda.",
  },
] as const;
