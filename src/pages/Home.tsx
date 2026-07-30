import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import CityContent from '../sections/CityContent';
import Services from '../sections/Services';
import About from '../sections/About';
import Contact from '../sections/Contact';
import { useSmoothScroll } from '../hooks/use-smooth-scroll';
import { CityProvider } from '../lib/cityContext';

export default function Home() {
  useSmoothScroll({ enableInitialHashSync: true });

  return (
    <CityProvider>
      <div className="bg-white min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <CityContent />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </CityProvider>
  );
}
