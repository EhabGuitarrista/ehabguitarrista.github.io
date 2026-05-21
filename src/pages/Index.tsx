import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Music from "@/components/Music";
import LivePerformances from "@/components/LivePerformances";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      {/* Hero → body transition.
          In light mode: bridges the dark stage-lit hero into the ivory programme below
          via a gradient from translucent dark to ivory. In dark mode: the gradient still
          fades from dark to dark (--background is dark), so it's effectively invisible. */}
      <div
        aria-hidden="true"
        className="h-16 md:h-20 -mt-16 md:-mt-20 relative z-10 pointer-events-none bg-gradient-to-b from-transparent to-background"
      />
      <About />
      <Music />
      <LivePerformances />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
