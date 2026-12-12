import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function BrandLogo({ placement }: { placement: "header" | "footer" }) {
  const inHeader = placement === "header";
  return (
    <a href="#hero" className="inline-flex shrink-0 p-2" aria-label="Reda Printing, kembali ke awal">
      <span className={cn("flex", /\.jpe?g$/i.test(siteConfig.logoPath) && "overflow-hidden rounded-full bg-paper-warm")}>
        <Image
          src={siteConfig.logoPath}
          alt="Emblem Reda Printing, Melayani sepenuh hati"
          width={inHeader ? 56 : 88}
          height={inHeader ? 56 : 88}
          loading={inHeader ? "eager" : "lazy"}
          className={cn("object-contain", inHeader ? "size-12 lg:size-14" : "size-22")}
        />
      </span>
    </a>
  );
}
