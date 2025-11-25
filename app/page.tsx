import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Featured from '@/components/Featured';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Projects from '@/components/Projects';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <About />
      <Featured />
      <Team />
      <Testimonials />
      <Projects />
      <Pricing />
      <Faq />
      <Contact />
      <Newsletter />
      <Footer />
    </main>
  );
}