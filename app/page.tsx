import Navbar from "../app/component/Navbar";
import Hero from "../app/component/Herosection";
import About from "../app/component/About";

import Projects from "../app/component/Projects";
import Contact from "../app/component/Contact";
import Footer from "../app/component/Footer";
export default function Home() {
  return (
    <main className="bg-slate-950 min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}