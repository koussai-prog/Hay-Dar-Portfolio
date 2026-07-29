import Layout from "./components/layout/Layout";
import Hero from "./sections/Hero/Hero";
import TechStack from "./sections/TechStack/TechStack";
import About from "./sections/About/About";
import Services from "./sections/Services/Services";
import Projects from "./sections/Projects/Projects";
import Contact from "./sections/Contact/Contact";
import SEO from "./components/SEO";
function App() {
  return (
    <>
    <SEO />
    <Layout>
      <Hero />
      <TechStack />
      <About />
      <Services />
      <Projects />
      <Contact />
    </Layout>
    </>
  );
}

export default App;