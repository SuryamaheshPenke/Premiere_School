import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Calendar, MapPin, Clock } from "lucide-react";

interface ExhibitionCardProps {
  title: string;
  date: string;
  location: string;
  time: string;
  description: string;
  image: string;
}

const exhibitions: ExhibitionCardProps[] = [
  {
    title: "Gurugram Schools Exhibition",
    date: "2-3 August 2025",
    location: "Apparel House, Sec 44",
    time: "10AM - 6PM",
    description: "Discover 30+ top schools from Gurugram region with admission counseling and scholarship information.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
  },
  {
    title: "Delhi NCR Education Fair",
    date: "15-16 August 2025",
    location: "Pragati Maidan, Delhi",
    time: "9AM - 7PM",
    description: "The largest education fair featuring 100+ schools from Delhi NCR with interactive sessions.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
  },
  {
    title: "Noida Schools Showcase",
    date: "22-23 August 2025",
    location: "NSEZ Convention Center",
    time: "10AM - 5PM",
    description: "Meet representatives from premium schools in Noida and Greater Noida area.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
  },
  {
    title: "Bangalore Education Summit",
    date: "5-6 September 2025",
    location: "Palace Grounds, Bangalore",
    time: "10AM - 6PM",
    description: "South India's premier education event with 50+ international and CBSE schools.",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=400&fit=crop",
  },
  {
    title: "Mumbai Schools Expo",
    date: "12-13 September 2025",
    location: "BKC Convention Hall",
    time: "9AM - 6PM",
    description: "Explore Mumbai's finest schools including IB, ICSE, and state board institutions.",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&h=400&fit=crop",
  },
  {
    title: "Pune Education Festival",
    date: "19-20 September 2025",
    location: "Pune Exhibition Center",
    time: "10AM - 5PM",
    description: "Annual education festival showcasing Pune's top educational institutions.",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
  },
];

function ExhibitionCard({ title, date, location, time, description, image }: ExhibitionCardProps) {
  return (
    <article className="group flex-shrink-0 w-[300px] md:w-[350px] bg-background rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-2xl transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={`${title} event`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" aria-hidden="true" />
      </div>
      
      <div className="p-5">
        <h3 className="font-serif text-xl font-semibold text-foreground mb-3 line-clamp-2">
          {title}
        </h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-golden" aria-hidden="true" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-golden" aria-hidden="true" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-golden" aria-hidden="true" />
            <span>{time}</span>
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm line-clamp-2">
          {description}
        </p>
      </div>
    </article>
  );
}

export function ExhibitionSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleCards = 3;
  const maxIndex = Math.max(0, exhibitions.length - visibleCards);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    if (isPlaying && !isPaused) {
      intervalRef.current = setInterval(handleNext, 4000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, isPaused, handleNext]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  // Touch handling
  const touchStart = useRef<number>(0);
  const touchEnd = useRef<number>(0);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    const diff = touchStart.current - touchEnd.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowLeft":
        handlePrev();
        break;
      case "ArrowRight":
        handleNext();
        break;
      case " ":
        e.preventDefault();
        togglePlay();
        break;
    }
  };

  return (
    <section 
      className="py-16 md:py-24 bg-hero-gradient overflow-hidden"
      aria-label="Upcoming exhibitions"
      role="region"
      aria-roledescription="carousel"
    >
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-accent mb-4">
            Upcoming Exhibitions
          </h2>
          <p className="text-accent/70 text-lg max-w-2xl mx-auto">
            Join us at premier education events across India
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="group"
          aria-label="Exhibition cards"
        >
          <div 
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ 
              transform: `translateX(-${currentIndex * (350 + 24)}px)` 
            }}
            aria-live="polite"
          >
            {exhibitions.map((exhibition, index) => (
              <ExhibitionCard key={index} {...exhibition} />
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8" role="group" aria-label="Carousel controls">
          <button
            onClick={handlePrev}
            className="slider-control"
            aria-label="Previous exhibition"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
          
          <button
            onClick={togglePlay}
            className="slider-control"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Play className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
          
          <button
            onClick={handleNext}
            className="slider-control"
            aria-label="Next exhibition"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>

          {/* Pagination */}
          <div className="flex gap-2 ml-4" role="tablist" aria-label="Exhibition selection">
            {exhibitions.slice(0, exhibitions.length - visibleCards + 1).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`pagination-dot ${index === currentIndex ? "active" : ""}`}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`Go to exhibition set ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
