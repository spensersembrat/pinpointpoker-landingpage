import Hero from "@/components/Hero";
import VideoShowcase from "@/components/VideoShowcase";
// import AboutUs from "@/components/BuiltByPokerPlayers";
// import RecentWorks from "@/components/ProofClips";
import Services from "@/components/Strategies";
import WhyThisMatters from "@/components/WhyThisMatters";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Testimonials />
      <VideoShowcase />
      {/* <AboutUs /> */}
      {/* <RecentWorks /> */}
      <Services />
      <WhyThisMatters />
      <CTASection />
    </>
  );
}
