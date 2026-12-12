"use client";

import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { customProduct, products } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import {
  colorLabels, fileStatuses, formatQuote, initialQuote, parseQuantity,
  prefillQuote, validateQuote, whatsappUrl, type Quote, type Selection,
} from "@/lib/quote";
import { Button } from "../ui/button";
import { Field, FieldGroup, errorProps } from "../ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { FinishingChoices, QuoteChoices } from "./QuoteOptions";
import { QuotePreview } from "./QuotePreview";
import { useQuoteSelection } from "./QuoteSelection";

const productOptions = ([...products.map(({ name }) => name), customProduct] as const)
  .map((value) => ({ value, label: value }));
const lineOptions = ([1, 2, 4, "unsure"] as const)
  .map((value) => ({ value, label: colorLabels[value] }));
const fileOptions = fileStatuses.map((value) => ({ value, label: value }));
const quantities = [500, 1000, 2500, 5000, 10000];

export function QuoteBuilder() {
  const form = useRef<HTMLFormElement>(null);
  const { selection, select } = useQuoteSelection();
  const [details, setDetails] = useState<Omit<Quote, keyof Selection>>(initialQuote);
  const [submitted, setSubmitted] = useState(false);
  const [animateQuantity, setAnimateQuantity] = useState(false);
  const quote = { ...details, ...selection };
  const product = products.find((item) => item.name === selection.product);
  const validation = validateQuote(quote);
  const errors = submitted ? validation.errors : {};
  const message = formatQuote(quote);

  function update(patch: Partial<typeof details>) {
    setDetails((current) => ({ ...current, ...patch }));
  }

  function chooseProduct(name: Selection["product"]) {
    const item = products.find((entry) => entry.name === name);
    if (item) {
      select(prefillQuote(selection, { product: item }));
    } else {
      select({ product: customProduct, line: "unsure" });
    }
  }

  function validate() {
    setSubmitted(true);
    const first = validation.firstError;
    if (!first) return true;
    requestAnimationFrame(() => {
      const field = form.current?.querySelector(`[data-field="${first}"]`);
      field?.querySelector<HTMLElement>('[role="radio"], input:not([type="hidden"]), textarea')?.focus();
    });
    return false;
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    const link = document.createElement("a");
    link.href = whatsappUrl(siteConfig.whatsappNumber, message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
    toast.success("Ringkasan spesifikasi siap dikirim ke WhatsApp.");
  }

  return (
    <section id="quote-builder" className="paper-grain border-y bg-paper-warm py-12 lg:py-16">
      <div className="print-width">
        <h2 className="max-w-3xl">Kirim Spesifikasi Cetak, Terima Estimasi Tanpa Bolak-Balik Chat.</h2>
        <p className="lead mt-4 text-ink-secondary">
          Isi spesifikasi singkat di bawah ini. Sistem akan merapikan format pesan agar tim kami bisa langsung menghitung kebutuhan kertas, plat warna, dan jadwal produksi Anda.
        </p>
        <form ref={form} noValidate onSubmit={send} className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <FieldGroup>
              <QuoteChoices
                name="product" label="Kategori / Jenis Produk" options={productOptions}
                value={selection.product} onChange={chooseProduct} error={errors.product}
              />
              <QuoteChoices
                name="line" label="Lini Warna Cetak" options={lineOptions}
                value={selection.line} onChange={(line) => select({ ...selection, line })} error={errors.line}
              />
              <Field name="paper" label="Ukuran & Bahan Kertas" error={errors.paper}>
                <div className="mb-3 flex flex-wrap gap-2">
                  {(product?.presets ?? ["A4", "A5", "F4"]).map((preset) => (
                    <Button
                      key={preset} type="button" variant="outline" size="spec"
                      onClick={() => update({ paper: preset })}
                    >
                      {preset}
                    </Button>
                  ))}
                </div>
                <Input
                  required id="paper" name="paper" value={quote.paper}
                  placeholder="18 x 12 x 6 cm, Ivory 300gsm"
                  onChange={(e) => update({ paper: e.target.value })}
                  {...errorProps("paper", errors.paper)}
                />
              </Field>
              <FinishingChoices selected={quote.finishing} onChange={(finishing) => update({ finishing })} />
              <Field name="quantity" label="Perkiraan Oplah (Qty)" error={errors.quantity}>
                <div className="mb-3 flex flex-wrap gap-2">
                  {quantities.map((qty) => (
                    <Button
                      type="button" key={qty} size="spec"
                      variant={quote.quantity === String(qty) ? "default" : "outline"}
                      onClick={(event) => {
                        setAnimateQuantity(event.detail > 0);
                        update({ quantity: String(qty) });
                      }}
                    >
                      {qty.toLocaleString("id-ID")}{qty === 10000 && "+"}
                    </Button>
                  ))}
                </div>
                <Input
                  type="number" min={1} step={1} inputMode="numeric" required
                  id="quantity" name="quantity" placeholder="Jumlah dalam pcs"
                  className="font-mono tabular-nums" value={quote.quantity}
                  onChange={(e) => {
                    setAnimateQuantity(false);
                    update({ quantity: e.target.value });
                  }}
                  {...errorProps("quantity", errors.quantity)}
                />
              </Field>
              <QuoteChoices
                name="file" label="Status File Desain" options={fileOptions} error={errors.file}
                value={quote.file} onChange={(file) => update({ file })}
              />
              <Field name="name" label="Nama / Nama Usaha" error={errors.name}>
                <Input
                  id="name" name="name" required minLength={2} autoComplete="name"
                  value={quote.name} onChange={(e) => update({ name: e.target.value })}
                  {...errorProps("name", errors.name)}
                />
              </Field>
              <Field name="notes" label="Catatan Tambahan / Target Deadline (opsional)" error={errors.notes}>
                <Textarea
                  id="notes" name="notes" maxLength={300} value={quote.notes}
                  placeholder="Butuh dikirim ke Bandung minggu depan"
                  onChange={(e) => update({ notes: e.target.value })}
                  {...errorProps("notes", errors.notes)}
                />
                <p className="spec mt-1 text-right text-ink-secondary">{quote.notes.length}/300</p>
              </Field>
            </FieldGroup>
          </div>
          <QuotePreview
            quantity={parseQuantity(quote.quantity)}
            animateQuantity={animateQuantity}
            message={message}
            warning={validation.warning}
            validate={validate}
          />
        </form>
      </div>
    </section>
  );
}
