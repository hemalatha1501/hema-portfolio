import Bento from "./components/Bento";
import Contact from "./components/Contact";
import Education from "./components/Education";
import FeaturedProject from "./components/FeaturedProject";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Stats from "./components/Stats";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Bento />
      <FeaturedProject />
      <Education />
      <Projects />
      <Contact />
      <Footer />

    </>
  );
}

export default App;