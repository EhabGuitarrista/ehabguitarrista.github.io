import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock } from "lucide-react";
import { useCMSContent } from "@/hooks/useCMSContent";
import YouTubeEmbed from "./YouTubeEmbed";

const Hero = () => {
  const { content, loading } = useCMSContent();
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <section id="home" className="dark min-h-screen md:min-h-[100vh] flex items-center justify-center relative overflow-hidden pt-20 md:pt-16 pb-8 md:pb-12 bg-background text-foreground isolate">
      {/* Mobile background - positioned lower */}
      <div className="absolute top-16 left-0 right-0 bottom-0 bg-background md:hidden">
        {content.hero.image ? (
          <img
            src={content.hero.image}
            alt="Ehab Guitarrista professional portrait with guitar on black background"
            className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
          />
        ) : null}
        {/* Static dark scrim — bottom-weighted for text legibility, theme-independent */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.55) 100%)' }}></div>
        {/* Bokeh — neutral white tint, theme-independent */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}></div>
        <div className="absolute top-1/3 right-1/3 w-24 h-24 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 rounded-full blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}></div>
        <div className="absolute bottom-1/4 right-1/2 w-28 h-28 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}></div>
        <div className="absolute top-2/3 left-1/6 w-18 h-18 rounded-full blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}></div>
      </div>

      {/* Desktop background - original positioning */}
      <div className="absolute inset-0 top-16 bg-background hidden md:block">
        {content.hero.image ? (
          <img
            src={content.hero.image}
            alt="Ehab Guitarrista professional portrait with guitar on black background"
            className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
          />
        ) : null}
        {/* Static dark scrim — bottom-weighted for text legibility, theme-independent */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.55) 100%)' }}></div>
        {/* Bokeh — neutral white tint, theme-independent */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}></div>
        <div className="absolute top-1/3 right-1/3 w-24 h-24 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 rounded-full blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}></div>
        <div className="absolute bottom-1/4 right-1/2 w-28 h-28 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}></div>
        <div className="absolute top-2/3 left-1/6 w-18 h-18 rounded-full blur-xl" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 container-max pt-20">
        {content.hero.title && (
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-primary text-glow mb-6 animate-fade-in opacity-70 md:opacity-100">
            {content.hero.title}
          </h1>
        )}
        {content.hero.subtitle && (
          <h2
            className="text-xl md:text-2xl text-foreground/90 mb-8 font-inter animate-fade-in"
            style={{ textShadow: '0 2px 14px rgba(0,0,0,0.65), 0 0 4px rgba(0,0,0,0.45)' }}
          >
            {content.hero.subtitle}
          </h2>
        )}
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {content.hero.bookButtonText && (
            <Button
              className="btn-primary transform hover:scale-105 transition-all duration-300 animate-fade-in"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }}
            >
              <Calendar className="mr-2 h-5 w-5" />
              {content.hero.bookButtonText}
            </Button>
          )}
          {content.hero.listenButtonText && (
            <Button
              className="btn-outline transform hover:scale-105 transition-all duration-300 animate-fade-in"
              onClick={() => {
                document.getElementById('music')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
                // Trigger auto-play after scroll
                setTimeout(() => {
                  window.dispatchEvent(new CustomEvent('autoPlayMusic'));
                }, 800);
              }}
            >
              {content.hero.listenButtonText}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;