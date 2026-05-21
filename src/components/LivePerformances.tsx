import { useState, useEffect, useRef } from "react";
import { Camera, X } from "lucide-react";
import { useVideoManager } from "@/hooks/useVideoManager";
import { useCMSContent } from "@/hooks/useCMSContent";

const LivePerformances = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const liveVideoRef = useVideoManager(false); // Disable autoplay
  const { content } = useCMSContent();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const iframe = entry.target.querySelector('iframe');
            if (iframe && iframe.src) {
              const url = new URL(iframe.src);
              if (!url.searchParams.has('autoplay')) {
                url.searchParams.set('autoplay', '1');
                url.searchParams.set('muted', '1');
                iframe.src = url.toString();
              }
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Use CMS data for performance photos
  const performancePhotos = content.performanceImages?.map(item => ({
    url: item.url,
    title: item.caption || item.title || '',
    description: item.description || ''
  })) || [];

  const allPhotos = [...performancePhotos];

  return (
    <section id="gallery" className="py-16 md:py-24 bg-background">
      <div className="container-max">
        <div className="text-center mb-10 md:mb-14">
          <span className="section-eyebrow">— On Stage —</span>
          {content.livePerformanceMoments?.title && (
            <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground tracking-tight">
              {content.livePerformanceMoments.title}
            </h2>
          )}
          <div className="rule-accent" />
        </div>

        {/* Banner Video — framed in photo-mat so the dark video plate sits
            like a tipped-in programme illustration on the ivory page. */}
        {content.videos?.bannerVideo?.url &&
         (content.videos.bannerVideo.url.includes('youtube.com') ||
          content.videos.bannerVideo.url.includes('youtu.be')) ? (
          <div className="mb-12 md:mb-16" ref={videoRef}>
            <div className="flex justify-center">
              <div className="w-full px-0 md:px-4">
                <div className="w-full max-w-none md:max-w-5xl mx-auto">
                  <div className="photo-frame p-1.5 md:p-2 rounded-xl">
                    <div className="bg-card border border-border rounded-lg overflow-hidden">
                      <iframe
                        width="100%"
                        height="400"
                        src={`https://www.youtube.com/embed/${content.videos.bannerVideo.url.includes('youtu.be')
                          ? content.videos.bannerVideo.url.split('/').pop()?.split('?')[0]
                          : content.videos.bannerVideo.url.split('v=')[1]?.split('&')[0]
                        }`}
                        title="Featured Performance"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full rounded-lg"
                        style={{ aspectRatio: '16/9', minHeight: '300px' }}
                      ></iframe>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Performance gallery — dark photography framed in mat treatment.
            On light pages, photos float on a soft warm shadow so the dark
            imagery has gravitas instead of fighting the ivory. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 px-3 md:px-0">
          {allPhotos.map((photo, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-xl transition-all duration-500"
              onClick={() => setSelectedImage(index)}
              style={{
                /* Light-mode photo card — warm ink shadow lifts the plate */
                boxShadow:
                  '0 1px 2px rgba(31,28,24,0.04), 0 8px 24px -10px rgba(31,28,24,0.12), 0 28px 56px -24px rgba(31,28,24,0.16)',
              }}
            >
              <div className="photo-frame p-1.5 rounded-xl group-hover:p-2 transition-[padding] duration-500">
                <div className="aspect-square bg-photo-mat dark:bg-muted flex items-center justify-center relative overflow-hidden rounded-lg">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Hover overlay — warm ink wash in light, neutral in dark */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent dark:from-black/60 dark:via-transparent dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                    <div className="flex items-center gap-2 text-white text-xs uppercase tracking-[0.18em] font-medium translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <Camera className="w-4 h-4" strokeWidth={1.75} />
                      <span>View</span>
                    </div>
                  </div>
                </div>
              </div>
              {(photo.title || photo.description) && (
                <div className="px-4 py-4 bg-card">
                  {photo.title && (
                    <h3 className="text-base font-playfair font-semibold text-foreground mb-1 tracking-tight">
                      {photo.title}
                    </h3>
                  )}
                  {photo.description && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {photo.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-white hover:text-primary transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={allPhotos[selectedImage].url}
                alt={allPhotos[selectedImage].title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              {(allPhotos[selectedImage].title || allPhotos[selectedImage].description) && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-4 rounded-b-lg">
                  {allPhotos[selectedImage].title && <h3 className="text-xl font-semibold mb-1">{allPhotos[selectedImage].title}</h3>}
                  {allPhotos[selectedImage].description && <p className="text-white/80">{allPhotos[selectedImage].description}</p>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LivePerformances;