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
        <a href="#quote-builder" className={buttonVariants({ className: "justify-self-end" })}>
          <WhatsappLogoIcon data-icon="inline-start" aria-hidden="true" />
          Minta Hitungan WA
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
