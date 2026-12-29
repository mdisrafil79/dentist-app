import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Chamber from "@/components/Chamber";
import Appointment from "@/components/Appointment";
import OnlineConsultation from "@/components/OnlineConsultation";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <About />
      <Chamber />
      <Appointment />
      <OnlineConsultation />
      <Reviews />
      <Faq />
      <Footer />
    </main>
  );
}