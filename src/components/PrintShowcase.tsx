import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { BooksIcon } from "@phosphor-icons/react/dist/ssr/Books";
import { ScissorsIcon } from "@phosphor-icons/react/dist/ssr/Scissors";
import { TicketIcon } from "@phosphor-icons/react/dist/ssr/Ticket";
import { finishing } from "@/data/finishing";
import { gallerySlots } from "@/data/gallery";
import { machines } from "@/data/machines";
import { PrintAssetPlaceholder } from "./PrintAssetPlaceholder";
import { ProductCatalog } from "./ProductCatalog";
import { PrefillLink } from "./quote/QuoteSelection";
import { SpecNumber } from "./SpecNumber";

const finishingIcons = [ScissorsIcon, BooksIcon, BookOpenIcon, TicketIcon];

export function PrintShowcase() {
  return (
    <div className="print-width divide-y border-b">
      <section id="kapabilitas" className="py-12 lg:py-16">
        <h2 className="max-w-3xl">Bayar Sesuai Jumlah Warna, Bukan Dipaksa Cetak 4 Warna untuk Semua.</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {machines.map(({ label, slot, description, colors, cta, examples }) => (
            <article key={slot} className="relative flex min-w-0 flex-col items-start gap-4 md:not-first:before:absolute md:not-first:before:inset-y-0 md:not-first:before:-left-5 md:not-first:before:border-l">
              <h3 className="spec rounded-xs bg-secondary px-2 py-1 text-secondary-foreground">
                <span className="sr-only">{label}</span>
                <span aria-hidden="true"><SpecNumber value={colors} /> Warna{colors === 4 && " (CMYK)"}</span>
              </h3>
              <PrintAssetPlaceholder slot={slot} />
              <p className="text-ink-secondary">{description}</p>
              <p className="mt-auto text-sm font-medium text-brand-secondary">Cocok untuk {examples}.</p>
              <PrefillLink choice={{ line: colors }}>{cta}</PrefillLink>
            </article>
          ))}
        </div>
      </section>
      <section id="produk" className="py-12 lg:py-16">
        <h2>Katalog Produk &amp; Finishing In-House</h2>
        <ProductCatalog />
        <div className="mt-8 grid gap-6 bg-paper-warm p-6 sm:grid-cols-2 lg:grid-cols-4">
          {finishing.map(({ name, description }, index) => {
            const Icon = finishingIcons[index];
            return (
              <div key={name}>
                <Icon weight="duotone" size={28} aria-hidden="true" className="mb-3 text-brand-secondary" />
                <h3>{name}</h3>
                <p className="mt-2 text-ink-secondary">{description}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section id="galeri" className="py-12 lg:py-16">
        <h2>Hasil Cetak &amp; Workshop</h2>
        <div className="mt-8 grid items-center gap-6 md:grid-cols-12 md:*:col-span-6 md:*:first:col-span-7 md:[&>:nth-child(2)]:col-span-5">
          {gallerySlots.map(({ slot, caption }) => (
            <figure key={slot}>
              <PrintAssetPlaceholder slot={slot} />
              <figcaption className="spec mt-3 text-ink-secondary">{slot} · {caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
