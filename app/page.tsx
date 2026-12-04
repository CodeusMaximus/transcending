
import HeroSection from "./components/HeroSection";

import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";

import FAQSection from "./components/FAQSection";
import InsuranceSection from "./components/InsuranceSection";

import TestimonialsSection from "./components/TestimonialsSection";

export default function Home() {
  return (
    <main className="min-h-screen">

      <HeroSection />
      <section aria-label="Download patient app" className="flex flex-col items-center justify-center gap-3 bg-white px-4 py-5 text-[#252525] sm:flex-row">
        <span className="text-sm font-semibold">Download our patient app</span>
        <div className="grid w-full max-w-[420px] grid-cols-2 gap-2 sm:w-auto sm:grid-cols-[190px_190px]">
        <a href="/app?install=ios" className="inline-flex h-14 min-w-0 items-center justify-center gap-2 rounded-xl bg-[#252525] px-2 py-2 text-xs font-semibold text-white sm:px-4 sm:text-sm"><svg viewBox="0 0 24 24" width="23" height="23" className="shrink-0" fill="currentColor" aria-hidden="true"><path d="M17.1 12.1c0-2 1.6-3 1.7-3.1-1-1.5-2.7-1.7-3.3-1.8-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.8-.4 6.9 1.2 9.2.8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 3-.7s1.8.7 3 .7 2-1.1 2.7-2.2c.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.3-.9-2.3-3.9zM14.6 5.8c.6-.8 1-1.8.9-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.7 1 .1 2.1-.5 2.8-1.3z"/></svg>Install for iOS</a>
        <a href="/app?install=android" className="inline-flex h-14 min-w-0 items-center justify-center gap-2 rounded-xl bg-[#176b46] px-2 py-2 text-xs font-semibold text-white sm:px-4 sm:text-sm"><svg viewBox="0 0 24 24" width="23" height="23" className="shrink-0" fill="currentColor" aria-hidden="true"><path d="M7.1 8.5 5.5 5.8l.9-.5 1.7 2.8a9 9 0 0 1 7.8 0l1.7-2.8.9.5-1.6 2.7A8.8 8.8 0 0 1 21 16H3a8.8 8.8 0 0 1 4.1-7.5z"/><circle cx="8" cy="12" r="1" fill="#176b46"/><circle cx="16" cy="12" r="1" fill="#176b46"/></svg>Install for Android</a>
        </div>
      </section>
      <section id="services" className="scroll-mt-32">
        <ServicesSection />
      </section>
      <InsuranceSection />
      <AboutSection />

      <FAQSection />
      <TestimonialsSection />

    </main>
  );
}