import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { MotionProvider } from './context/MotionContext';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Milestones } from './sections/Milestones';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

function App() {
  return (
    <MotionProvider>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="main-content" tabIndex={-1}>
          <Hero />
          <About />
          <Journey />
          <Skills />
          <Projects />
          <Milestones />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}

export default App;
