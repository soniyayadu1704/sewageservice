import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Trusted from "./component/Trusted";
import Services from "./component/Services";
//import WhyChoose from "./components/WhyChoose";
import BeforeAfter from "./component/BeforeAfter";
//import Timeline from "./components/Timeline";
//import Testimonials from "./components/Testimonials";
//import CTA from "./components/CTA";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Trusted />
      <Services />
      
      <BeforeAfter />
      <Contact />
      <Footer />
    </>
  );
}

