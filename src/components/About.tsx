import { Calendar, MapPin, Users, Award } from "lucide-react";
import ehabHeadshot from "@/assets/ehab-headshot.jpg";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState, useEffect, useRef } from "react";
import { useVideoManager } from "@/hooks/useVideoManager";
import { useCMSContent } from "@/hooks/useCMSContent";
import YouTubeEmbed from "./YouTubeEmbed";

const About = () => {
  const { content, loading } = useCMSContent();
  const [isExtendedBioOpen, setIsExtendedBioOpen] = useState(false);
  const videoRef = useVideoManager(true); // Keep autoplay for About section only
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Debug video source
  const videoSrc = content.videos?.aboutSection?.file;
  console.log('About video source:', videoSrc);
  console.log('Full video data:', content.videos?.aboutSection);
  console.log('Content loading state:', loading);

  return (
    <section id="about" className="bg-background pt-16 md:pt-24 pb-12 md:pb-16">
      {content.about.title && (
        <div className="text-center mb-10 md:mb-14">
          <span className="section-eyebrow">— The Artist —</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary text-glow">
            {content.about.title}
          </h2>
          <div className="rule-accent" />
        </div>
      )}

      <div className="container-max px-6 pb-6 md:pb-8">
        
        <div className={`grid grid-cols-1 ${content.videos?.aboutSection?.file && (content.videos.aboutSection.file.includes('youtube.com') || content.videos.aboutSection.file.includes('youtu.be')) ? 'lg:grid-cols-2' : ''} gap-6 md:gap-8 items-start mb-6 md:mb-8`}>
          {/* Professional Video — framed in photo-mat treatment so it sits like
              an inset plate on the programme page rather than floating raw. */}
          {content.videos?.aboutSection?.file &&
           (content.videos.aboutSection.file.includes('youtube.com') ||
            content.videos.aboutSection.file.includes('youtu.be')) && (
            <div className="w-full">
              <div className="photo-frame p-1.5 md:p-2 rounded-xl">
                <div className="bg-card border border-border rounded-lg overflow-hidden w-full">
                  <YouTubeEmbed
                    url={content.videos.aboutSection.file}
                    title="About Ehab Guitarrista"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* About Content */}
          <div className="space-y-4">
            {content.about.mainDescription && (
              <p className="text-lg leading-relaxed text-foreground font-medium">
                {content.about.mainDescription}
              </p>
            )}

            {content.about.secondParagraph && (
              <p className="text-lg leading-relaxed text-foreground font-medium">
                {content.about.secondParagraph}
              </p>
            )}

            {content.about.thirdParagraph && (
              <p className="text-lg leading-relaxed text-foreground font-medium">
                {content.about.thirdParagraph}
              </p>
            )}

            {content.about.fourthParagraph && (
              <p className="text-lg leading-relaxed text-foreground font-medium">
                {content.about.fourthParagraph}
              </p>
            )}
          </div>
        </div>
        
        {/* Extended Bio — restyled as a programme "second-leaf" card */}
        <div className="mb-10 md:mb-14">
          <Collapsible open={isExtendedBioOpen} onOpenChange={setIsExtendedBioOpen}>
            <CollapsibleTrigger className="card-professional flex items-center justify-center w-full text-foreground group cursor-pointer">
              <span className="text-xl font-playfair font-semibold tracking-tight">
                Extended Biography
              </span>
              <span
                className="ml-3 inline-flex items-center justify-center w-6 h-6 rounded-full border border-border-strong text-foreground/80 text-sm font-medium transition-transform duration-300 group-hover:border-accent group-hover:text-accent"
                style={{ transform: isExtendedBioOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                aria-hidden="true"
              >
                +
              </span>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="card-professional p-6 md:p-8 space-y-5">
                {content.about.extendedBio && (
                  <>
                    {(content.about.extendedBio.earlyLife.title || content.about.extendedBio.earlyLife.text) && (
                      <div>
                        {content.about.extendedBio.earlyLife.title && (
                          <h4 className="text-xl font-playfair font-bold text-foreground mb-3">{content.about.extendedBio.earlyLife.title}</h4>
                        )}
                        {content.about.extendedBio.earlyLife.text && (
                          <p className="text-muted-foreground leading-relaxed">
                            {content.about.extendedBio.earlyLife.text}
                          </p>
                        )}
                      </div>
                    )}

                    {(content.about.extendedBio.mentorship.title || content.about.extendedBio.mentorship.text) && (
                      <div>
                        {content.about.extendedBio.mentorship.title && (
                          <h4 className="text-xl font-playfair font-bold text-foreground mb-3">{content.about.extendedBio.mentorship.title}</h4>
                        )}
                        {content.about.extendedBio.mentorship.text && (
                          <p className="text-muted-foreground leading-relaxed">
                            {content.about.extendedBio.mentorship.text}
                          </p>
                        )}
                      </div>
                    )}

                    {(content.about.extendedBio.professional.title || content.about.extendedBio.professional.text) && (
                      <div>
                        {content.about.extendedBio.professional.title && (
                          <h4 className="text-xl font-playfair font-bold text-foreground mb-3">{content.about.extendedBio.professional.title}</h4>
                        )}
                        {content.about.extendedBio.professional.text && (
                          <p className="text-muted-foreground leading-relaxed">
                            {content.about.extendedBio.professional.text}
                          </p>
                        )}
                      </div>
                    )}

                    {content.about.extendedBio.musicalPhilosophy && (content.about.extendedBio.musicalPhilosophy.title || content.about.extendedBio.musicalPhilosophy.text) && (
                      <div>
                        {content.about.extendedBio.musicalPhilosophy.title && (
                          <h4 className="text-xl font-playfair font-bold text-foreground mb-3">{content.about.extendedBio.musicalPhilosophy.title}</h4>
                        )}
                        {content.about.extendedBio.musicalPhilosophy.text && (
                          <p className="text-muted-foreground leading-relaxed">
                            {content.about.extendedBio.musicalPhilosophy.text}
                          </p>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
        
        {/* Stats Grid — programme accolades. Terracotta numerals (light) /
            primary white (dark). Playfair Display for the numerals so they
            read as editorial pull-quotes. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {(content.stats.yearsPerforming.number || content.stats.yearsPerforming.label) && (
            <div className="stats-card">
              <Calendar className="w-7 h-7 text-foreground/55 dark:text-primary mx-auto mb-4" strokeWidth={1.5} />
              {content.stats.yearsPerforming.number && (
                <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-1 text-accent dark:text-primary tracking-tight">
                  {content.stats.yearsPerforming.number}
                </h3>
              )}
              {content.stats.yearsPerforming.label && (
                <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground mt-2">
                  {content.stats.yearsPerforming.label}
                </p>
              )}
            </div>
          )}

          {(content.stats.citiesToured.number || content.stats.citiesToured.label) && (
            <div className="stats-card">
              <MapPin className="w-7 h-7 text-foreground/55 dark:text-primary mx-auto mb-4" strokeWidth={1.5} />
              {content.stats.citiesToured.number && (
                <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-1 text-accent dark:text-primary tracking-tight">
                  {content.stats.citiesToured.number}
                </h3>
              )}
              {content.stats.citiesToured.label && (
                <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground mt-2">
                  {content.stats.citiesToured.label}
                </p>
              )}
            </div>
          )}

          {(content.stats.showsPlayed.number || content.stats.showsPlayed.label) && (
            <div className="stats-card">
              <Users className="w-7 h-7 text-foreground/55 dark:text-primary mx-auto mb-4" strokeWidth={1.5} />
              {content.stats.showsPlayed.number && (
                <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-1 text-accent dark:text-primary tracking-tight">
                  {content.stats.showsPlayed.number}
                </h3>
              )}
              {content.stats.showsPlayed.label && (
                <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground mt-2">
                  {content.stats.showsPlayed.label}
                </p>
              )}
            </div>
          )}

          {(content.stats.awardsWon.number || content.stats.awardsWon.label) && (
            <div className="stats-card">
              <Award className="w-7 h-7 text-foreground/55 dark:text-primary mx-auto mb-4" strokeWidth={1.5} />
              {content.stats.awardsWon.number && (
                <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-1 text-accent dark:text-primary tracking-tight">
                  {content.stats.awardsWon.number}
                </h3>
              )}
              {content.stats.awardsWon.label && (
                <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground mt-2">
                  {content.stats.awardsWon.label}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;