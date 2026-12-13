import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Stories from "@/components/Stories";
import SuccessfulMarriages from "@/components/SuccessfulMarriages";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-paper">
        <HeroSection />
        <WhyChooseUs />
        <Stories />
        <SuccessfulMarriages />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
