import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { navigation, siteConfig } from "@/data/site-config";
import { BrandLogo } from "./BrandLogo";
import { buttonVariants } from "./ui/button";

export function Footer() {
  const { workshop, whatsappNumber, operatingHours } = siteConfig;
  return (
    <footer id="footer" className="paper-grain border-t-2 border-ink-primary bg-paper-warm pb-(--bar-clearance)">
      <div className="print-width grid gap-8 py-10 md:grid-cols-12 md:py-14">
        <div className="flex flex-col items-start gap-2 md:col-span-5">
          <div className="-ml-2 flex"><BrandLogo placement="footer" /></div>
          <h2 className="text-2xl">{siteConfig.name}</h2>
          <p className="text-ink-secondary">{siteConfig.tagline}</p>
          <address className="flex flex-col items-start text-sm not-italic">
            {workshop.address && <p>{workshop.address}</p>}
            {operatingHours && <p>{operatingHours}</p>}
            {workshop.mapsUrl && (
              <a className="nav-link gap-2" href={workshop.mapsUrl} target="_blank" rel="noopener noreferrer">
                <MapPinIcon aria-hidden="true" size={20} /> Google Maps
              </a>
            )}
            {whatsappNumber && (
              <a className="nav-link gap-2" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                <WhatsappLogoIcon aria-hidden="true" size={20} /> WhatsApp +{whatsappNumber}
              </a>
            )}
          </address>
        </div>
        <nav aria-label="Navigasi cepat" className="flex flex-wrap gap-x-5 md:col-span-2 md:flex-col md:items-start">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-5 md:col-span-5">
          <p className="lead text-pretty">
            Siap kirim spesifikasi dari sekarang atau tanya dulu soal bahan &amp; oplah&mdash;kami melayani sepenuh hati.
          </p>
          <a href="#quote-builder" className={buttonVariants({ size: "lg" })}>
            Diskusikan Spesifikasi Cetak Anda
          </a>
        </div>
      </div>
    </footer>
  );
}
