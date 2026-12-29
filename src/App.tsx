import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Transformacion } from "./components/Transformacion";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { Pasos } from "./components/Pasos";
import { Contact } from "./components/Contact";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <Transformacion />
      <Portfolio />
      <About />
      <Testimonials />
      <Pasos />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
