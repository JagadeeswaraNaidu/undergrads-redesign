import Navigation from '@/components/sections/Navigation';
import Hero from '@/components/sections/Hero';
import TrustedBy from '@/components/sections/TrustedBy';
import Services from '@/components/sections/Services';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import CaseStudies from '@/components/sections/CaseStudies';
import Testimonials from '@/components/sections/Testimonials';
import Process from '@/components/sections/Process';
import Consultation from '@/components/sections/Consultation';
import FAQ from '@/components/sections/FAQ';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <TrustedBy />
        <Services />
        <WhyChooseUs />
        <CaseStudies />
        <Testimonials />
        <Process />
        <Consultation />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
