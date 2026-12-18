import BuiltForStrip from "@/components/BuiltForStrip";
import Controls from "@/components/Controls";
import DayFlow from "@/components/DayFlow";
import Demo from "@/components/Demo";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Offline from "@/components/Offline";
import ProductTour from "@/components/ProductTour";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <BuiltForStrip />
        <Features />
        <ProductTour />
        <DayFlow />
        <Offline />
        <Controls />
        <Demo />
      </main>
      <Footer />
    </>
  );
}
