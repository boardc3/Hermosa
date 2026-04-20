import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Heritage } from './components/Heritage';
import { Amenities } from './components/Amenities';
import { Gallery } from './components/Gallery';
import { Meticulous } from './components/Meticulous';
import { TheHouse } from './components/TheHouse';
import { Curated } from './components/Curated';
import { Neighborhood } from './components/Neighborhood';
import { Ritual } from './components/Ritual';
import { Essentials } from './components/Essentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useReveal } from './hooks/useReveal';

function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Heritage />
        <Amenities />
        <Gallery />
        <Meticulous />
        <TheHouse />
        <Curated />
        <Neighborhood />
        <Ritual />
        <Essentials />
        <Contact />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default App;
