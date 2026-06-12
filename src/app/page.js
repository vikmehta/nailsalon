import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
// import Social from '@/components/Social';
import Booking from '@/components/Booking';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Gallery />
      {/* <Social /> */}
      <Booking />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
