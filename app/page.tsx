import Hero from "./sections/Hero";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Services from "./sections/Services";
import OurWork from "./sections/OurWork";
import Testimonials from "./sections/Testimonials";
import ContactSection from "./sections/ContactForm";
import Footer from "./components/Footer";
import FAQSection from "./sections/Faq";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services/>
      <OurWork/>
      <Testimonials/>
      <FAQSection/>
      <ContactSection/>
      <Footer/>
    </>
  );
}
