import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { navigation } from "@/data/site-config";
import { BrandLogo } from "./BrandLogo";
import { MobileMenu } from "./MobileMenu";
import { buttonVariants } from "./ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-paper-white/95 shadow-[0_1px_0_var(--color-paper-line)]">
      <div className="print-width flex h-(--header-height) items-center gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="-ml-2 mr-auto flex">
          <BrandLogo placement="header" />
        </div>
        <nav aria-label="Utama" className="hidden gap-9 lg:flex">
          {navigation.map(({ label, href }) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </nav>
        <a
          href="#quote-builder"
          className={buttonVariants({ className: "shrink-0 justify-self-end whitespace-nowrap max-[360px]:px-2.5 max-[360px]:text-xs" })}
        >
          <WhatsappLogoIcon data-icon="inline-start" aria-hidden="true" />
          <span><span className="max-[360px]:hidden">Minta </span>Hitungan WA</span>
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
