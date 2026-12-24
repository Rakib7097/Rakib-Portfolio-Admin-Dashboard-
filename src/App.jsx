import { BookingProvider } from './context/BookingContext';
import { ContentProvider } from './context/ContentContext';
import { useReveal } from './hooks/useReveal';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Showcase, { useProjectRoute } from './components/Projects/Showcase';
import About from './components/About/About';
import Services from './components/Services/Services';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Process from './components/Process/Process';
import Pricing from './components/Pricing/Pricing';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import ContactModal from './components/Contact/ContactModal';
import Footer from './components/Footer/Footer';

// Page assembly — the same document structure as the original static site:
// header, <main> with all sections, the project showcase page + lightbox
// (outside <main>), the footer, and the contact modal + toast. While a
// showcase page is open (#/project/<slug>), <main> is hidden, exactly as
// the original router did it.
export default function App() {
  const projectSlug = useProjectRoute();
  useReveal();

  return (
    <ContentProvider>
    <BookingProvider>
      <Header />
      <main id="home" hidden={!!projectSlug}>
        <Hero />
        <Projects />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Process />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Showcase slug={projectSlug} />
      <Footer />
      <ContactModal />
    </BookingProvider>
    </ContentProvider>
  );
}
