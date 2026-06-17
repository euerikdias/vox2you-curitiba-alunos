import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { PorQueEscolher } from '@/components/sections/PorQueEscolher';
import { ParaQuem } from '@/components/sections/ParaQuem';
import { SobreCursos } from '@/components/sections/SobreCursos';
import { Depoimentos } from '@/components/sections/Depoimentos';
import { FAQ } from '@/components/sections/FAQ';
import { CTAFinal } from '@/components/sections/CTAFinal';
import { Footer } from '@/components/sections/Footer';
import { FloatingWhatsappBtn } from '@/components/ui/floating-whatsapp-btn';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <Hero />
      <PorQueEscolher />
      <ParaQuem />
      <SobreCursos />
      <Depoimentos />
      <FAQ />
      <CTAFinal />
      <Footer />
      <FloatingWhatsappBtn />
    </main>
  );
}
