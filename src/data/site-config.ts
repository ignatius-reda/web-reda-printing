const businessName = "Reda Printing";
const streetAddress = "15, Jl. Kalibaru Timur IV No.4, RT.6/RW.2, Bungur, Kec. Senen";
const city = "Jakarta Pusat";
const region = "DKI Jakarta";
const postalCode = "10460";
const address = `${streetAddress}, ${city}, ${region} ${postalCode}`;

export const siteConfig = {
  name: businessName,
  // [TBD-01] Jam respons CS belum dikonfirmasi.
  whatsappNumber: "628118602999",
  operatingHours: "",

  // [TBD-02] Lokasi workshop dan jangkauan pengiriman dicatat terpisah.
  workshop: {
    address,
    streetAddress,
    city,
    region,
    postalCode,
    country: "ID",
    serviceArea: "",
    shippingCoverage: "",
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessName + ", " + address)}`,
  },

  // [TBD-03] Identitas resmi.
  tagline: "Melayani sepenuh hati",
  logoPath: "/images/reda-printing.png",

  // [TBD-04] Isi URL produksi lengkap saat build, tanpa memakai host pratinjau.
  domain: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "",
  seo: {
    title: `${businessName} | Percetakan Offset di ${city}`,
    description: `Cetak offset 1, 2, dan 4 warna di Senen, ${city}. Dari nota NCR hingga dus kemasan, dengan pond dan jilid di workshop. Minta penawaran via WhatsApp.`,
  },

  // [TBD-05] Hanya tampilkan data yang sudah dikonfirmasi.
  foundedYear: null as number | null,
  machines: [] as { brand: string; model: string }[],
  productionCapacity: "",
  clientCategories: [] as string[],
};

export const navigation = [
  { label: "Kapabilitas", href: "#kapabilitas" },
  { label: "Produk", href: "#produk" },
  { label: "Alur Cetak", href: "#alur-cetak" },
  { label: "FAQ", href: "#faq" },
] as const;
