import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { siteConfig } from "@/data/site-config";
import { PrintAssetPlaceholder } from "./PrintAssetPlaceholder";
import { buttonVariants } from "./ui/button";

export function Hero() {
  return (
    <section id="hero" className="paper-grain border-b">
      <div className="print-width grid items-center gap-8 py-8 md:py-14 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <p className="spec rounded-xs bg-brand-secondary-soft px-1.5 py-1 text-balance text-brand-secondary sm:px-2">
            OFFSET 1 · 2 · 4 WARNA | <span className="whitespace-nowrap">FINISHING IN-HOUSE</span>
          </p>
          <h1>
            Cetak Offset 1, 2, hingga <span className="max-lg:whitespace-nowrap">4 Warna.</span> Presisi dari Lembar Pertama sampai Ribuan.
          </h1>
          <p className="lead text-ink-secondary">
            Dari nota NCR, formulir, dan buku teks hingga dus kemasan, katalog, dan brosur full color.
            Seluruh proses cetak sampai pond, jilid lem panas, jahit kawat, dan nomorator kami kerjakan langsung di workshop.
          </p>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#quote-builder" className={buttonVariants({ size: "lg" })}>
              <WhatsappLogoIcon aria-hidden="true" data-icon="inline-start" />
              Susun Spek &amp; Hitung via WA
            </a>
            <a href="#kapabilitas" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Lihat Lini Mesin 1-4 Warna
            </a>
          </div>
          <p className="spec border-t border-accent-gold pt-3 text-ink-secondary">
            Panduan MOQ offset mulai 500–1.000 pcs · Gratis konsultasi kertas, plat warna, &amp; cek kesiapan file.
          </p>
        </div>
        <figure className="lg:col-span-5">
          <PrintAssetPlaceholder slot="IMG-01" />
          <figcaption className="mt-3 flex items-center justify-between">
            <span className="text-sm font-medium text-ink-secondary">{siteConfig.tagline}</span>
            <span aria-hidden="true" className="flex *:h-2 *:w-5">
              <span className="bg-brand-secondary" /><span className="bg-brand-primary" />
              <span className="bg-accent-gold" /><span className="bg-ink-primary" />
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
