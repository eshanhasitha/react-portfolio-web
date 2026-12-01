import { CONFIG } from './data/config';
import useReveal from './hooks/useReveal';
import usePointerFx from './hooks/usePointerFx';
import useScrollFx from './hooks/useScrollFx';
import Overlays from './components/Overlays';
import Preloader from './components/Preloader';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Courses from './components/Courses';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Fyp from './components/Fyp';
import Quote from './components/Quote';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Milestones from './components/Milestones';
import Gallery from './components/Gallery';
import Bands from './components/Bands';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  // These run after the whole page has mounted, so every section exists when they attach.
  useReveal();
  usePointerFx();
  useScrollFx();

  return (
    <>
      <FloatingActions />
      <Overlays />
      <Preloader text={CONFIG.loaderText} />
      <Background />
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Courses />
      <Publications />
      <Fyp />
      <Quote />
      <Projects />
      <Achievements />
      <Milestones />
      <Gallery />
      <Bands />
      <Contact />
      <Footer />
    </>
  );
}
