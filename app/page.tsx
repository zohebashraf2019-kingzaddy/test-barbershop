import Navbar from "@/components/Navbar";
import CinematicScroll from "@/components/CinematicScroll";
import About from "@/components/About";
import Services from "@/components/Services";
import Barbers from "@/components/Barbers";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBookBar from "@/components/MobileBookBar";
import SmoothScroll from "@/components/SmoothScroll";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <RevealOnScroll />
      <Navbar />
      <main id="main">
        <CinematicScroll />
        <About />
        <Services />
        <Barbers />
        <Gallery />
        <Reviews />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
