import { printSteps, moqGuide } from "@/data/process";

export function HowToOrder() {
  return (
    <section id="alur-cetak" className="print-width py-12 lg:py-16">
      <h2>Alur Pemesanan &amp; Panduan MOQ</h2>
      <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {printSteps.map(({ title, description }, index) => (
          <li key={title} className="border-t pt-4">
            <span className="spec text-brand-secondary">0{index + 1}</span>
            <h3 className="my-2">{title}</h3>
            <p className="text-ink-secondary">{description}</p>
          </li>
        ))}
      </ol>
      <aside className="mt-8 border-l-3 border-accent-gold bg-paper-warm p-6">
        <h3>{moqGuide.title}</h3>
        <p className="mt-2 text-ink-secondary">{moqGuide.description}</p>
      </aside>
    </section>
  );
}
