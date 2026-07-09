import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Testimonial from "./components/Testimonials";

function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <About/>
      <Contact/>
      <Footer/>
      <Projects/>
      <Services/>
      <Skills/>
      <Testimonial/>
    </>
  );
}

export default App;