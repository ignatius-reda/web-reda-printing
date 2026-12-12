import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowToOrder } from "@/components/HowToOrder";
import { Navbar } from "@/components/Navbar";
import { PrintShowcase } from "@/components/PrintShowcase";
import { QuoteBuilder } from "@/components/quote/QuoteBuilder";
import { QuoteProvider } from "@/components/quote/QuoteSelection";
import { StickyMobileConversionBar } from "@/components/StickyMobileConversionBar";

export default function Home() {
  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:bg-paper-white focus:p-3" href="#main">
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <QuoteProvider>
          <PrintShowcase />
          <HowToOrder />
          <QuoteBuilder />
        </QuoteProvider>
        <FaqSection />
      </main>
      <Footer />
      <StickyMobileConversionBar />
    </>
  );
}
