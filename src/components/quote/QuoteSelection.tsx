"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { colorLabels, prefillQuote, type Prefill, type Selection } from "@/lib/quote";
import { buttonVariants } from "../ui/button";

type SelectionContext = {
  selection: Selection;
  select: (next: Selection) => void;
};

const QuoteContext = createContext<SelectionContext | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [selection, select] = useState<Selection>({ product: "", line: "" });
  return <QuoteContext value={{ selection, select }}>{children}</QuoteContext>;
}

export function useQuoteSelection() {
  const context = use(QuoteContext);
  if (!context) throw new Error("QuoteProvider harus membungkus komponen penawaran.");
  return context;
}

export function PrefillLink({ choice, children }: { choice: Prefill; children: ReactNode }) {
  const { selection, select } = useQuoteSelection();

  return (
    <a
      href="#quote-builder"
      className={buttonVariants({ variant: "outline", className: "w-full" })}
      onClick={() => {
        const next = prefillQuote(selection, choice);
        select(next);
        const line = "line" in choice ? choice.line : choice.product.recommendedLine;
        const product = "product" in choice ? choice.product.name + " · " : "";
        toast.success(`Terisi otomatis: ${product}${colorLabels[line]}`, { id: "quote-selection" });
      }}
    >
      {children}
    </a>
  );
}
