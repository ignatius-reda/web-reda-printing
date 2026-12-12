import { useRef } from "react";
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy";
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { toast } from "sonner";
import { SpecNumber } from "../SpecNumber";
import { Button } from "../ui/button";

type PreviewProps = {
  message: string;
  quantity: number | null;
  animateQuantity: boolean;
  warning: string | null;
  validate: () => boolean;
};

export function QuotePreview({ message, quantity, animateQuantity, warning, validate }: PreviewProps) {
  const preview = useRef<HTMLPreElement>(null);

  async function copyMessage() {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(message);
      toast.success("Spesifikasi disalin. Tinggal tempel ke WhatsApp Anda.");
    } catch {
      if (preview.current) window.getSelection()?.selectAllChildren(preview.current);
      toast.error("Akses papan klip ditolak. Salin teks yang dipilih secara manual.");
    }
  }

  return (
    <aside aria-labelledby="preview-title" className="min-w-0 self-start lg:sticky lg:top-22 lg:col-span-5">
      <div className="relative rounded-lg border bg-paper-white p-5 shadow-sheet sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 grid grid-cols-2 place-content-between text-ink-primary/25 *:size-2.5">
          <span className="border-t border-l border-current" />
          <span className="justify-self-end border-t border-r border-current" />
          <span className="border-b border-l border-current" />
          <span className="justify-self-end border-r border-b border-current" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-primary pb-4">
          <h3 id="preview-title">Preview Pesan WA</h3>
          {quantity && (
            <span aria-hidden="true" className="spec rounded-xs bg-brand-secondary-soft px-2 py-1 text-brand-secondary">
              <SpecNumber value={quantity} animate={animateQuantity} /> pcs
            </span>
          )}
        </div>
        <pre ref={preview} className="spec mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-ink-secondary">
          {message}
        </pre>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {warning && (
          <p className="mt-4 flex items-start gap-2 border-l-3 border-accent-gold bg-paper-white p-4 text-sm">
            <InfoIcon aria-hidden="true" size={20} className="shrink-0 text-accent-gold-ink" />
            {warning}
          </p>
        )}
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <Button type="submit" size="lg">
          <WhatsappLogoIcon data-icon="inline-start" aria-hidden="true" />
          Kirim Spesifikasi ke WhatsApp
        </Button>
        <Button variant="outline" type="button" onClick={copyMessage}>
          <CopyIcon data-icon="inline-start" aria-hidden="true" />
          Salin Teks Spesifikasi
        </Button>
        <p className="text-sm text-ink-secondary">
          100% custom quote sesuai spesifikasi kertas, plat, &amp; oplah terbaru. Tidak ada biaya konsultasi.
        </p>
      </div>
    </aside>
  );
}
