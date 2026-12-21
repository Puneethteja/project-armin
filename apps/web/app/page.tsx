import { Navbar } from "../components/Navbar";
import { AboutUsSection } from "../components/about-us/AboutUsSection";

export default function WebHomePage() {
  return (
    <main id="home" className="flex min-h-screen flex-col">
      <Navbar />
      <AboutUsSection />

      {/* Blank placeholders for remaining fest sections */}
      <section id="events" aria-label="Events" className="min-h-[30vh] w-full bg-[#F5E6C4]" />
      <section id="faqs" aria-label="FAQs" className="min-h-[30vh] w-full bg-[#F5E6C4]" />
      <section id="sponsors" aria-label="Sponsors" className="min-h-[30vh] w-full bg-[#F5E6C4]" />
    </main>
  );
}
