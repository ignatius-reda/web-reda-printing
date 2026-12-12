"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { navigation } from "@/data/site-config";
import { Button } from "./ui/button";

export function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={<Button variant="ghost" size="icon" className="lg:hidden" />}
        aria-label="Buka menu"
      >
        <ListIcon aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-ink-primary/30 transition-opacity duration-250 ease-sheet-drawer data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 w-4/5 max-w-sm overflow-y-auto bg-paper-white p-6 shadow-sticky transition-[transform,opacity] duration-250 ease-sheet-drawer data-starting-style:[transform:translateX(100%)] data-starting-style:opacity-0 data-ending-style:[transform:translateX(100%)] data-ending-style:opacity-0">
          <div className="flex items-center justify-between border-b-2 border-ink-primary pb-3">
            <Dialog.Title className="text-xl">Navigasi</Dialog.Title>
            <Dialog.Close render={<Button variant="ghost" size="icon" />} aria-label="Tutup menu">
              <XIcon aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label="Menu seluler" className="flex flex-col divide-y">
            {navigation.map(({ label, href }) => (
              <Dialog.Close
                key={href}
                nativeButton={false}
                render={<a href={href} />}
                className="nav-link py-5"
              >
                {label}
              </Dialog.Close>
            ))}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
