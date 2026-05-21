import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Play } from "lucide-react";
import { useVideoManager } from "@/hooks/useVideoManager";
import { useCMSContent } from "@/hooks/useCMSContent";
import { useState, useEffect } from "react";
import YouTubeEmbed from "@/components/YouTubeEmbed";

interface PerformanceVideo {
  title: string;
  description: string;
  video: string;
  thumbnail?: string;
  order: number;
  featured: boolean;
}

// Dynamic Video Section Component
const DynamicVideoSection = ({ video, index }: { video: PerformanceVideo; index: number }) => {
  // Determine aspect ratio based on video content or index
  const isWideVideo = video.featured || index === 0; // First video or featured videos are wide
  const maxWidth = isWideVideo ? 'max-w-5xl' : 'max-w-md';

  // Check if it's a YouTube URL
  const isYouTubeUrl = video.video && (
    video.video.includes('youtube.com') ||
    video.video.includes('youtu.be')
  );

  // Only render if we have a YouTube URL
  if (!isYouTubeUrl) {
    return null;
  }

  return (
    <div className="w-full">
      <h3 className="text-xl md:text-2xl font-playfair font-semibold text-center text-foreground mb-3 md:mb-4 tracking-tight">
        {video.title}
      </h3>
      {video.description && (
        <p className="text-center text-muted-foreground mb-5 md:mb-6 max-w-2xl mx-auto leading-relaxed">
          {video.description}
        </p>
      )}
      <div className={`w-full ${maxWidth} mx-auto`}>
        <div className="photo-frame p-1.5 md:p-2 rounded-xl">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <YouTubeEmbed
              url={video.video}
              title={video.title}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Performances = () => {
  const { content } = useCMSContent();
  const [performanceVideos, setPerformanceVideos] = useState<PerformanceVideo[]>([]);
  
  // Load performance videos from CMS (both fixed and dynamic)
  useEffect(() => {
    const loadPerformanceVideos = async () => {
      const videos: PerformanceVideo[] = [];
      let orderCounter = 100; // Start dynamic videos at order 100+ to avoid conflicts
      
      // 1. Load from existing fixed video fields (current working system) - YouTube only
      if (content.videos?.billBournePerformances?.file &&
          (content.videos.billBournePerformances.file.includes('youtube.com') ||
           content.videos.billBournePerformances.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.billBournePerformances.title,
          description: "Collaborative performance with renowned artist",
          video: content.videos.billBournePerformances.file,
          order: 1,
          featured: true
        });
      }

      if (content.videos?.notreDame?.file &&
          (content.videos.notreDame.file.includes('youtube.com') ||
           content.videos.notreDame.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.notreDame.title,
          description: "Intimate acoustic performance in historic chapel",
          video: content.videos.notreDame.file,
          order: 2,
          featured: false
        });
      }

      if (content.videos?.piano?.file &&
          (content.videos.piano.file.includes('youtube.com') ||
           content.videos.piano.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.piano.title,
          description: "Multi-instrumental showcase",
          video: content.videos.piano.file,
          order: 3,
          featured: false
        });
      }

      if (content.videos?.ensemble?.file &&
          (content.videos.ensemble.file.includes('youtube.com') ||
           content.videos.ensemble.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.ensemble.title,
          description: "Full band performance with multiple instruments",
          video: content.videos.ensemble.file,
          order: 4,
          featured: false
        });
      }

      if (content.videos?.oud?.file &&
          (content.videos.oud.file.includes('youtube.com') ||
           content.videos.oud.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.oud.title,
          description: "Traditional Middle Eastern instrument performance",
          video: content.videos.oud.file,
          order: 5,
          featured: false
        });
      }

      if (content.videos?.video8?.file &&
          (content.videos.video8.file.includes('youtube.com') ||
           content.videos.video8.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.video8.title,
          description: "Additional performance video",
          video: content.videos.video8.file,
          order: 8,
          featured: false
        });
      }

      if (content.videos?.video9?.file &&
          (content.videos.video9.file.includes('youtube.com') ||
           content.videos.video9.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.video9.title,
          description: "Additional performance video",
          video: content.videos.video9.file,
          order: 9,
          featured: false
        });
      }

      if (content.videos?.video10?.file &&
          (content.videos.video10.file.includes('youtube.com') ||
           content.videos.video10.file.includes('youtu.be'))) {
        videos.push({
          title: content.videos.video10.title,
          description: "Additional performance video",
          video: content.videos.video10.file,
          order: 10,
          featured: false
        });
      }
      
      // 2. Load from CMS-managed performance videos (performanceVideo1, performanceVideo2, etc.) - YouTube only
      if (content.videos) {
        Object.keys(content.videos).forEach((key) => {
          if (key.startsWith('performanceVideo') && content.videos[key]?.file &&
              (content.videos[key].file.includes('youtube.com') ||
               content.videos[key].file.includes('youtu.be'))) {
            const videoIndex = parseInt(key.replace('performanceVideo', '')) || orderCounter;
            videos.push({
              title: content.videos[key].title || `Performance Video ${videoIndex}`,
              description: content.videos[key].description || '',
              video: content.videos[key].file,
              order: videoIndex + 50, // Start dynamic videos at order 50+ to avoid conflicts
              featured: false
            });
          }
        });
      }
      
      // 3. Legacy JSON loading removed - now using CMS exclusively
      
      // Sort by order
      videos.sort((a, b) => a.order - b.order);
      setPerformanceVideos(videos);
    };
    
    loadPerformanceVideos();
  }, [content.videos]);


  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24">
        {/* Programme cover */}
        <section className="pt-8 pb-10 md:pt-12 md:pb-14 bg-background">
          <div className="container-max text-center">
            <span className="section-eyebrow">— Programme —</span>
            {content.performancePage?.mainTitle && (
              <h1 className="text-4xl md:text-6xl font-playfair font-bold text-glow text-foreground tracking-tight mb-3">
                {content.performancePage.mainTitle}
              </h1>
            )}
            <div className="rule-accent" />
            {content.performancePage?.mainSubtitle && (
              <p className="text-lg md:text-xl text-muted-foreground mb-8 md:mb-12 max-w-3xl mx-auto font-inter leading-relaxed">
                {content.performancePage.mainSubtitle}
              </p>
            )}
            
            {/* Dynamic Performance Videos - Only show if YouTube videos exist */}
            {performanceVideos.filter(video =>
              video.video && (video.video.includes('youtube.com') || video.video.includes('youtu.be'))
            ).length > 0 && (
              <div className="space-y-8 md:space-y-12">
                {performanceVideos
                  .filter(video =>
                    video.video && (video.video.includes('youtube.com') || video.video.includes('youtu.be'))
                  )
                  .map((video, index) => (
                    <DynamicVideoSection
                      key={`${video.title}-${index}`}
                      video={video}
                      index={index}
                    />
                  ))
                }
              </div>
            )}
          </div>
        </section>

        {/* Event Posters — programme listings */}
        <section className="py-16 md:py-24 section-band">
          <div className="container-max">
            <div className="text-center mb-10 md:mb-14">
              <span className="section-eyebrow">— Upcoming —</span>
              {content.performancePage?.eventsTitle && (
                <h2 className="text-4xl md:text-5xl font-playfair font-bold text-glow text-foreground tracking-tight">
                  {content.performancePage.eventsTitle}
                </h2>
              )}
              <div className="rule-accent" />
              {content.performancePage?.eventsDescription && (
                <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
                  {content.performancePage.eventsDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 container-max">
              {content.upcomingEvents && content.upcomingEvents.length > 0 ? (
                content.upcomingEvents.map((event, index) => (
                  <div
                    key={index}
                    className="card-professional p-0 overflow-hidden group cursor-pointer"
                  >
                    <div className="aspect-[3/4] bg-photo-mat dark:bg-muted overflow-hidden">
                      <img
                        src={event.url}
                        alt={event.alt || `${event.title} event poster`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5 md:p-6 space-y-3">
                      <h3 className="text-xl font-playfair font-semibold text-foreground text-center tracking-tight">
                        {event.title}
                      </h3>

                      {/* Event Details */}
                      <div className="space-y-2 text-sm">
                        {event.date && (
                          <div className="flex items-center justify-center text-muted-foreground">
                            <span className="font-medium">📅 {event.date}</span>
                          </div>
                        )}

                        {event.time && (
                          <div className="flex items-center justify-center text-muted-foreground">
                            <span className="font-medium">🕒 {event.time}</span>
                          </div>
                        )}

                        {event.location && (
                          <div className="flex items-center justify-center text-muted-foreground">
                            <span className="font-medium">📍 {event.location}</span>
                          </div>
                        )}

                        {event.ticketLink && (
                          <div className="flex items-center justify-center pt-2">
                            <a
                              href={event.ticketLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
                            >
                              🎫 Click here for tickets
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center text-muted-foreground">
                  No upcoming events available.
                </div>
              )}
            </div>
            
            {content.bookExperience?.title && (
              <div className="text-center mt-14 md:mt-20">
                <div className="card-professional p-10 md:p-12 max-w-2xl mx-auto">
                  <span className="section-eyebrow">— Booking —</span>
                  <h3 className="text-2xl md:text-3xl font-playfair font-bold text-foreground mb-4 tracking-tight">
                    {content.bookExperience.title}
                  </h3>
                  {content.bookExperience.description && (
                    <p className="text-muted-foreground mb-7 leading-relaxed max-w-md mx-auto">
                      {content.bookExperience.description}
                    </p>
                  )}
                  {content.bookExperience.buttonText && (
                    <button
                      className="btn-primary"
                      onClick={() => {
                        window.location.href = '#/';
                        setTimeout(() => {
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }, 500);
                      }}
                    >
                      {content.bookExperience.buttonText}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Performances;