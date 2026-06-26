import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BentoFeatures from "./components/BentoFeatures";
import Pricing from "./components/Pricing";
import SocialProof from "./components/SocialProof";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <div className="divider" />
        <BentoFeatures />
        <div className="divider" />
        <SocialProof />
        <div className="divider" />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
