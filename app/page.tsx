import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PlatformBanner from "@/components/PlatformBanner";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-fuchsia-500/30">
      <Navbar />
      <main>
        <Hero />
        <PlatformBanner />
        <Features />
        <HowItWorks />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
