import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ProductTour from "@/components/ProductTour";
import FeatureTiles from "@/components/FeatureTiles";
import Testimonial from "@/components/Testimonial";
import Insights from "@/components/Insights";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <ProductTour />
      <FeatureTiles />
      <Testimonial />
      <Insights />
      <Faq />
      <FinalCta />
    </main>
  );
}
