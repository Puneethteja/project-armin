import { Navbar } from "../components/Navbar";
import { AboutUsSection } from "../components/about-us/AboutUsSection";
import { LazyFooter } from "../components/footer/LazyFooter";

export default function WebHomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5E6C4]">
      <Navbar />

      <main id="home" className="flex flex-1 flex-col">
        <AboutUsSection />

        {/* Zero-height anchor targets so About Us hands off seamlessly to Footer */}
        <div id="events" aria-label="Events" className="h-0 scroll-mt-20" />
        <div id="faqs" aria-label="FAQs" className="h-0 scroll-mt-20" />
        <div id="sponsors" aria-label="Sponsors" className="h-0 scroll-mt-20" />
      </main>

      {/* True Footer anchored seamlessly below About Us, fading up into view */}
      <div className="w-full">
        <LazyFooter />
      </div>
    </div>
  );
}
