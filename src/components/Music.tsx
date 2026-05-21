import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useCMSContent } from "@/hooks/useCMSContent";

const Music = () => {
  const { content, loading } = useCMSContent();
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const tracks = content.music.tracks;

  // Ensure currentTrack is valid
  const validCurrentTrack = Math.max(0, Math.min(currentTrack, tracks.length - 1));

  useEffect(() => {
    if (validCurrentTrack !== currentTrack) {
      setCurrentTrack(validCurrentTrack);
    }
  }, [tracks.length, currentTrack, validCurrentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !tracks[validCurrentTrack]) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnd = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = (e: Event) => {
      console.error('Audio error:', e);
      setIsPlaying(false);
    };

    const handleCanPlay = () => {
      console.log('Audio can play:', tracks[validCurrentTrack]?.title);
    };

    const handlePlay = () => {
      // Pause all videos when audio starts playing
      const allVideos = document.querySelectorAll('video');
      allVideos.forEach((video) => {
        if (!video.paused) {
          video.pause();
        }
      });
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnd);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnd);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
    };
  }, [validCurrentTrack, tracks]);

  // Listen for auto-play trigger from Hero button
  useEffect(() => {
    const handleAutoPlay = async () => {
      if (!isPlaying && audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error('Error auto-playing music:', error);
        }
      }
    };

    const handleVideoPausedAudio = () => {
      // Update UI when video pauses audio
      setIsPlaying(false);
    };

    window.addEventListener('autoPlayMusic', handleAutoPlay);
    window.addEventListener('videoPausedAudio', handleVideoPausedAudio);
    
    return () => {
      window.removeEventListener('autoPlayMusic', handleAutoPlay);
      window.removeEventListener('videoPausedAudio', handleVideoPausedAudio);
    };
  }, [isPlaying]);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        await audio.play();
      }
      setIsPlaying(!isPlaying);
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    }
  };

  const handleTrackSelect = (index: number) => {
    const audio = audioRef.current;
    const wasPlaying = isPlaying; // Remember if music was playing
    
    setCurrentTrack(index);
    setCurrentTime(0);
    
    if (audio) {
      audio.load(); // Load the new track
      
      if (wasPlaying) {
        // If music was playing, auto-play the new track once it's ready
        const playWhenReady = () => {
          audio.play().then(() => {
            setIsPlaying(true);
          }).catch((error) => {
            console.error('Error auto-playing track:', error);
            setIsPlaying(false);
          });
          audio.removeEventListener('canplaythrough', playWhenReady);
        };
        
        audio.addEventListener('canplaythrough', playWhenReady);
      } else {
        setIsPlaying(false);
      }
    }
  };

  const handleSkipBack = () => {
    if (validCurrentTrack > 0) {
      handleTrackSelect(validCurrentTrack - 1);
    }
  };

  const handleSkipForward = () => {
    if (validCurrentTrack < tracks.length - 1) {
      handleTrackSelect(validCurrentTrack + 1);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * duration;

    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Show loading state
  if (loading) {
    return (
      <section id="music" className="section-padding bg-background py-24 md:py-32">
        <div className="container-max text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-glow mb-6">
            Loading Music...
          </h2>
        </div>
      </section>
    );
  }

  // Check if there are valid tracks with audio files
  const hasValidTracks = tracks && tracks.length > 0 && tracks.some(track => {
    const audioUrl = track.file || (track as any).url || '';
    return audioUrl && audioUrl.trim() !== '';
  });

  // If no valid tracks, don't render the music section at all
  if (!hasValidTracks) {
    return null;
  }

  return (
    <section id="music" className="section-padding section-band py-24 md:py-32">
      <div className="container-max">
        <div className="text-center mb-12 md:mb-16">
          <span className="section-eyebrow">— The Repertoire —</span>
          {content.music.title && content.music.title.trim() !== '' && (
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-glow">
              {content.music.title}
            </h2>
          )}
          <div className="rule-accent" />
          {content.music.subtitle && content.music.subtitle.trim() !== '' && (
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
              {content.music.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Audio Player — framed as the centerpiece programme card */}
          <div className="audio-player p-8 md:p-10">
            {(tracks[validCurrentTrack]?.file || (tracks[validCurrentTrack] as any)?.url) && (
              <audio
                ref={audioRef}
                src={tracks[validCurrentTrack]?.file || (tracks[validCurrentTrack] as any)?.url}
                preload="metadata"
              />
            )}

            <div className="flex items-center justify-center mb-6">
              {/* Now-playing emblem — terracotta wash in light, primary wash in dark */}
              <div className="w-20 h-20 rounded-full flex items-center justify-center bg-accent-soft dark:bg-primary/20 ring-1 ring-accent/20 dark:ring-primary/30">
                <Volume2 className="w-9 h-9 text-accent dark:text-primary" strokeWidth={1.5} />
              </div>
            </div>
            
            {tracks[validCurrentTrack]?.title && (
              <h3 className="text-xl font-semibold text-center mb-2 text-foreground">
                {tracks[validCurrentTrack]?.title}
              </h3>
            )}
            {tracks[validCurrentTrack]?.description && (
              <p className="text-muted-foreground text-center mb-6">
                {tracks[validCurrentTrack]?.description}
              </p>
            )}
            
            {/* Progress Bar — terracotta fill in light, primary white in dark */}
            <div className="mb-6">
              <div className="flex justify-between text-xs font-mono text-muted-foreground mb-2 tracking-wider">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <div
                className="w-full bg-muted rounded-full h-1.5 cursor-pointer overflow-hidden"
                onClick={handleProgressClick}
              >
                <div
                  className="h-1.5 rounded-full transition-all duration-150 bg-accent dark:bg-primary"
                  style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
                ></div>
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="transition-all duration-300 transform hover:scale-110"
                onClick={handleSkipBack}
                disabled={validCurrentTrack === 0}
              >
                <SkipBack className="h-5 w-5" />
              </Button>
              <Button
                onClick={handlePlayPause}
                className="bg-primary text-primary-foreground rounded-full w-14 h-14 p-0 transition-all duration-300 transform hover:scale-110 hover:bg-accent hover:text-accent-foreground dark:hover:bg-primary dark:hover:text-primary-foreground shadow-lg"
              >
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-[1px]" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="transition-all duration-300 transform hover:scale-110"
                onClick={handleSkipForward}
                disabled={validCurrentTrack === tracks.length - 1}
              >
                <SkipForward className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Featured Tracks — programme set list. Active track gets terracotta
              wash + accent edge in light mode; primary highlight in dark. */}
          <div>
            {content.music.featuredTracksTitle && content.music.featuredTracksTitle.trim() !== '' && (
              <h3 className="text-2xl font-playfair font-bold mb-6 text-foreground tracking-tight">
                {content.music.featuredTracksTitle}
              </h3>
            )}

            <div className="space-y-3">
              {tracks.map((track, index) => (
                <div
                  key={index}
                  className={`relative border rounded-lg p-4 cursor-pointer transition-all duration-300 bg-card ${
                    validCurrentTrack === index
                      ? 'border-accent dark:border-primary shadow-[0_8px_24px_-12px_hsl(var(--accent)/0.45)] dark:shadow-lg'
                      : 'border-border hover:border-accent/50 dark:hover:border-primary/50 hover:shadow-[0_4px_16px_-8px_rgba(31,28,24,0.10)] dark:hover:shadow-md'
                  }`}
                  onClick={() => handleTrackSelect(index)}
                >
                  {/* Left "now playing" gutter — only on active track in light mode */}
                  {validCurrentTrack === index && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-accent dark:bg-primary"
                    />
                  )}
                  <div className="flex items-center space-x-4">
                    <Button
                      size="sm"
                      variant={validCurrentTrack === index && isPlaying ? "default" : "outline"}
                      className={`rounded-full w-10 h-10 p-0 transition-all duration-300 transform hover:scale-110 ${
                        validCurrentTrack === index && isPlaying
                          ? 'bg-accent text-accent-foreground hover:bg-accent/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90'
                          : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (validCurrentTrack === index) {
                          handlePlayPause();
                        } else {
                          handleTrackSelect(index);
                          setTimeout(() => {
                            audioRef.current?.play().then(() => {
                              setIsPlaying(true);
                            }).catch((error) => {
                              console.error('Error playing track:', error);
                            });
                          }, 100);
                        }
                      }}
                    >
                      {validCurrentTrack === index && isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-[1px]" />
                      )}
                    </Button>
                    
                    <div className="flex-1">
                      {track.title && (
                        <h4 className="font-semibold text-foreground">{track.title}</h4>
                      )}
                      {track.description && (
                        <p className="text-sm text-muted-foreground">{track.description}</p>
                      )}
                    </div>
                    
                    <span className="text-sm text-muted-foreground">
                      {validCurrentTrack === index && duration ? formatTime(duration) : "--:--"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Music;