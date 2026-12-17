
import Navbar from './components/layout/Navbar';
import Footer from "./components/layout/Footer";
import EarthBackground from './components/EarthBackground';

import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Approach from "./sections/Approach";
import Contact from "./sections/Contact";

import './styles/Navbar.css';
import './styles/Hero.css';
import './styles/About.css';
import './styles/Services.css';
import './styles/Projects.css';


function App() {
  return (
    <>
    <EarthBackground />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Approach />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
