import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Coverage from '@/components/Coverage';
import FAQ from '@/components/FAQ';
import BottomCTA from '@/components/BottomCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full bg-brand-light">
        <Hero />
        <Services />
        <About />
        <Process />
        <Pricing />
        <Coverage />
        <FAQ />
        <BottomCTA />
      </main>
      <Footer />
    </>
  );
}
