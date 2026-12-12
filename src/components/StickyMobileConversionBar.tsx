"use client";

import { useEffect, useState } from "react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { buttonVariants } from "./ui/button";

export function StickyMobileConversionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const builder = document.getElementById("quote-builder");
    if (!hero || !builder) return;

    const observer = new IntersectionObserver(() => {
      const pastHero = hero.getBoundingClientRect().bottom < 0;
      const beforeBuilder = builder.getBoundingClientRect().top > document.documentElement.clientHeight;
      setVisible(pastHero && beforeBuilder);
    });
    observer.observe(hero);
    observer.observe(builder);
    // Anchor jumps can skip the builder without changing its intersection state.
    document.querySelectorAll("#faq, #footer").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Penawaran cetak"
      className="fixed inset-x-0 bottom-0 z-20 border-t bg-paper-white pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-sticky lg:hidden"
    >
      <div className="print-width flex items-center gap-3">
        <span className="spec shrink-0 border-l-3 border-accent-gold pl-2">MOQ 500+ pcs</span>
        <a href="#quote-builder" className={buttonVariants({ className: "flex-1 max-[360px]:px-2" })}>
          <WhatsappLogoIcon data-icon="inline-start" aria-hidden="true" />
          Isi Spesifikasi WA
        </a>
      </div>
    </aside>
  );
}
