"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@number-flow/react";
import { productCategories, products } from "@/data/products";
import { PrefillLink } from "./quote/QuoteSelection";

const filters = { all: "Semua", ...productCategories };

export function ProductCatalog() {
  const [active, setActive] = useState<Tabs.Tab.Value>("all");
  const reduced = usePrefersReducedMotion();
  const [keyboard, setKeyboard] = useState(false);

  return (
    <Tabs.Root value={active} onValueChange={setActive} className="mt-7">
      <Tabs.List
        aria-label="Kategori produk"
        activateOnFocus
        onKeyDownCapture={() => setKeyboard(true)}
        onPointerDownCapture={() => setKeyboard(false)}
        className="flex flex-wrap gap-1 border-b sm:gap-3"
      >
        {Object.entries(filters).map(([value, label]) => (
          <Tabs.Tab
            key={value}
            value={value}
            className="relative min-h-11 px-2 py-3 text-left text-ui font-semibold text-ink-secondary hover:bg-paper-warm data-active:text-brand-primary sm:px-4"
          >
            {label}
            {value === active && (
              <motion.span
                aria-hidden="true"
                layoutId={reduced || keyboard ? undefined : "product-filter"}
                transition={{ type: "spring", bounce: 0, duration: 0.22 }}
                className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-primary"
              />
            )}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {Object.keys(filters).map((value) => (
        <Tabs.Panel key={value} value={value}>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.filter((item) => value === "all" || item.category === value).map((product) => (
              <li key={product.name} className="flex flex-col items-start gap-3 rounded-md border bg-card p-5 product-card hover:border-brand-secondary">
                <span className="spec rounded-xs bg-brand-secondary-soft px-2 py-1 text-brand-secondary">
                  {product.recommendedLine} Warna
                </span>
                <h3>{product.name}</h3>
                <p className="mb-2 text-ink-secondary">{product.description}</p>
                <span className="spec mt-auto text-ink-secondary">
                  MOQ ±500–1.000 pcs · {product.recommendedLine} Warna
                </span>
                <PrefillLink choice={{ product }}>
                  Masukkan ke Form Penawaran
                  <span className="sr-only"> untuk {product.name}</span>
                </PrefillLink>
              </li>
            ))}
          </ul>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
