import { useState, useEffect, useCallback, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroBg from "@/assets/hero-bg.jpg";

const heroSlides = [
  {
    title: "Discover Gurugram's",
    highlight: "Top 30+ Schools",
    subtitle: "ALL IN ONE PLACE",
    venue: "Apparel House,",
    location: "Sec 44, Gurugram",
    date: "2-3 August 2025",
    time: "Sat-Sun | 10AM - 6PM",
  },
  {
    title: "India's Premier",
    highlight: "Schools Exhibition",
    subtitle: "EDUCATION EXCELLENCE",
    venue: "Apparel House,",
    location: "Sec 44, Gurugram",
    date: "2-3 August 2025",
    time: "Sat-Sun | 10AM - 6PM",
  },
  {
    title: "Find the Perfect",
    highlight: "School for Your Child",
    subtitle: "ONE STOP DESTINATION",
    venue: "Apparel House,",
    location: "Sec 44, Gurugram",
    date: "2-3 August 2025",
    time: "Sat-Sun | 10AM - 6PM",
  },
];

// Kids images for the vertical scrolling columns - using reliable Unsplash URLs
const kidsImagesCol1 = [
  { id: 1, alt: "Child with balloons", src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&h=400&fit=crop" },
  { id: 2, alt: "Student learning", src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=300&h=400&fit=crop" },
  { id: 3, alt: "Child studying", src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=400&fit=crop" },
];

const kidsImagesCol2 = [
  { id: 4, alt: "Happy student", src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=300&h=400&fit=crop" },
  { id: 5, alt: "Kids in classroom", src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=300&h=400&fit=crop" },
  { id: 6, alt: "Student reading", src: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=400&fit=crop" },
];

const kidsImagesCol3 = [
  { id: 7, alt: "Kids playing", src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=300&h=400&fit=crop" },
  { id: 8, alt: "School children", src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&h=400&fit=crop" },
  { id: 9, alt: "Happy kids", src: "https://images.unsplash.com/photo-1516627145428-6d02e7a8b95c?w=300&h=400&fit=crop" },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isImagesPaused, setIsImagesPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Auto-play functionality for main slider
  useEffect(() => {
    if (isPlaying && !isPaused) {
      intervalRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, isPaused, nextSlide]);

  const handleImagesPause = () => setIsImagesPaused(true);
  const handleImagesResume = () => setIsImagesPaused(false);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowLeft":
        prevSlide();
        break;
      case "ArrowRight":
        nextSlide();
        break;
      case " ":
        e.preventDefault();
        togglePlay();
        break;
    }
  };

  const slide = heroSlides[currentSlide];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      role="region"
      aria-label="Hero slider"
      aria-roledescription="carousel"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-hero-gradient opacity-90" aria-hidden="true" />

      <div className="container relative z-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Content */}
          <div className="lg:col-span-4 text-left space-y-6" aria-live="polite">
            <div key={currentSlide} className="space-y-2 animate-fade-in-up">
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-accent leading-tight">
                {slide.title}
                <br />
                <span className="text-4xl md:text-5xl lg:text-6xl font-bold">
                  {slide.highlight}
                </span>
              </h1>
              <p className="text-lg md:text-xl text-accent/80 tracking-widest font-medium">
                {slide.subtitle}
              </p>
            </div>

            {/* Event Details Card */}
            <div className="inline-flex items-center gap-4 bg-golden-gradient rounded-full px-6 py-4 text-primary font-medium">
              <div className="border-r border-primary/30 pr-4">
                <p className="font-semibold">{slide.venue}</p>
                <p className="text-sm opacity-80">{slide.location}</p>
              </div>
              <div>
                <p className="font-semibold">{slide.date}</p>
                <p className="text-sm opacity-80">{slide.time}</p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-4 pt-4" role="group" aria-label="Slider controls">
              <button
                onClick={prevSlide}
                className="slider-control"
                aria-label="Previous slide"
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
                onClick={nextSlide}
                className="slider-control"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>

              {/* Pagination dots */}
              <div className="flex gap-2 ml-4" role="tablist" aria-label="Slide selection">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`pagination-dot ${index === currentSlide ? "active" : ""}`}
                    role="tab"
                    aria-selected={index === currentSlide}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Center - Kids Images Vertical Scroll */}
          <div 
            className="hidden lg:block lg:col-span-4 h-[500px] overflow-hidden"
            aria-label="Student images gallery"
            onMouseEnter={handleImagesPause}
            onMouseLeave={handleImagesResume}
          >
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto h-full">
              {/* Column 1 - Scroll Up */}
              <div className="relative h-full overflow-hidden rounded-2xl">
                <div 
                  className={`flex flex-col gap-3 ${isImagesPaused ? '' : 'animate-scroll-up'}`}
                  style={{ willChange: 'transform' }}
                >
                  {[...kidsImagesCol1, ...kidsImagesCol1].map((image, index) => (
                    <div
                      key={`col1-${image.id}-${index}`}
                      className="relative overflow-hidden rounded-2xl aspect-[3/4] flex-shrink-0"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2 - Scroll Up (slower) */}
              <div className="relative h-full overflow-hidden rounded-2xl">
                <div 
                  className={`flex flex-col gap-3 ${isImagesPaused ? '' : 'animate-scroll-up-slow'}`}
                  style={{ willChange: 'transform' }}
                >
                  {[...kidsImagesCol2, ...kidsImagesCol2].map((image, index) => (
                    <div
                      key={`col2-${image.id}-${index}`}
                      className="relative overflow-hidden rounded-2xl aspect-[3/4] flex-shrink-0"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3 - Scroll Up (different speed) */}
              <div className="relative h-full overflow-hidden rounded-2xl">
                <div 
                  className={`flex flex-col gap-3 ${isImagesPaused ? '' : 'animate-scroll-up-fast'}`}
                  style={{ willChange: 'transform' }}
                >
                  {[...kidsImagesCol3, ...kidsImagesCol3].map((image, index) => (
                    <div
                      key={`col3-${image.id}-${index}`}
                      className="relative overflow-hidden rounded-2xl aspect-[3/4] flex-shrink-0"
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Enquiry Form */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 md:p-8 max-w-md lg:ml-auto">
            <h2 className="font-serif text-2xl md:text-3xl text-card-foreground mb-6">
              Enquire Now
            </h2>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="parentName" className="sr-only">
                  Parent's Name
                </label>
                <Input
                  id="parentName"
                  type="text"
                  placeholder="Parent's Name"
                  variant="glass"
                  required
                  aria-required="true"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="sr-only">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Phone number"
                  variant="glass"
                  required
                  aria-required="true"
                />
              </div>
              
              <div>
                <label htmlFor="grade" className="sr-only">
                  Which grade are you looking for?
                </label>
                <textarea
                  id="grade"
                  placeholder="Which grade are you looking for?"
                  className="flex w-full rounded-lg border bg-secondary/20 backdrop-blur-sm border-secondary/30 text-card-foreground placeholder:text-card-foreground/60 focus:border-accent focus:ring-accent px-4 py-3 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-h-[100px] resize-none transition-all duration-200"
                  required
                  aria-required="true"
                />
              </div>
              
              <Button variant="golden" size="lg" className="w-full group">
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
                <span>SUBMIT</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
