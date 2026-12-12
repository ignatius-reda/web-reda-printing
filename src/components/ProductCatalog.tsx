"use client";

import { Tabs } from "@base-ui/react/tabs";
import { productCategories, products } from "@/data/products";
import { PrefillLink } from "./quote/QuoteSelection";

const filters = { all: "Semua", ...productCategories };

export function ProductCatalog() {
  return (
    <Tabs.Root defaultValue="all" className="mt-7">
      <Tabs.List
        aria-label="Kategori produk"
        activateOnFocus
        className="flex flex-wrap gap-1 border-b sm:gap-3"
      >
        {Object.entries(filters).map(([value, label]) => (
          <Tabs.Tab
            key={value}
            value={value}
            className="relative min-h-11 px-2 py-3 text-left text-ui font-semibold text-ink-secondary hover:bg-paper-warm data-active:text-brand-primary sm:px-4
              after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-brand-primary after:opacity-0 after:transition-opacity after:duration-150 data-active:after:opacity-100"
          >
            {label}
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
