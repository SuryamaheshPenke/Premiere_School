import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, GraduationCap, Users, Award, BookOpen } from "lucide-react";

interface SchoolCardProps {
  name: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  index: number;
}

const schools: Omit<SchoolCardProps, "index">[] = [
  {
    name: "Pre-School & Nursery",
    description: "Foundation years for early learners with play-based curriculum",
    features: ["Age 2-5 years", "Play-based learning", "Safe environment"],
    icon: <Users className="w-8 h-8" aria-hidden="true" />,
  },
  {
    name: "Primary Schools",
    description: "Building strong fundamentals in academics and character",
    features: ["Grades 1-5", "Holistic development", "Activity-based"],
    icon: <BookOpen className="w-8 h-8" aria-hidden="true" />,
  },
  {
    name: "Secondary Schools",
    description: "Comprehensive education preparing students for higher studies",
    features: ["Grades 6-10", "Board affiliated", "Career guidance"],
    icon: <GraduationCap className="w-8 h-8" aria-hidden="true" />,
  },
  {
    name: "Senior Secondary",
    description: "Specialized streams with focus on competitive exams",
    features: ["Grades 11-12", "Science/Commerce/Arts", "University prep"],
    icon: <Award className="w-8 h-8" aria-hidden="true" />,
  },
];

function SchoolCard({ name, description, features, icon, index }: SchoolCardProps) {
  return (
    <article 
      className="group relative bg-background rounded-2xl p-6 md:p-8 border border-border hover:border-golden/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex-shrink-0 w-[280px] md:w-auto"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 rounded-xl bg-primary/10 text-golden group-hover:bg-golden group-hover:text-primary transition-colors">
          {icon}
        </div>
        <h3 className="font-serif text-xl font-semibold text-foreground">
          {name}
        </h3>
      </div>
      
      <p className="text-muted-foreground mb-4 leading-relaxed">
        {description}
      </p>
      
      <ul className="space-y-2" aria-label={`Features of ${name}`}>
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-golden" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ChooseSchoolSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(schools.length - 1, prev + 1));
  };

  const handleTouchStart = useRef<number>(0);
  const handleTouchEnd = useRef<number>(0);

  const onTouchStart = (e: React.TouchEvent) => {
    handleTouchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleTouchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    const diff = handleTouchStart.current - handleTouchEnd.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section 
      className="py-16 md:py-24 bg-background"
      aria-label="Choose your school category"
    >
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Choose the School
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find the perfect educational institution for every stage of your child's journey
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {schools.map((school, index) => (
            <SchoolCard key={index} {...school} index={index} />
          ))}
        </div>

        {/* Mobile Slider */}
        <div 
          className="md:hidden relative"
          ref={containerRef}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div 
            className="flex gap-4 transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${currentIndex * 296}px)` }}
            role="list"
            aria-label="School categories"
          >
            {schools.map((school, index) => (
              <div key={index} role="listitem">
                <SchoolCard {...school} index={index} />
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="slider-control !border-primary !text-primary hover:!bg-primary hover:!text-primary-foreground disabled:opacity-30"
              aria-label="Previous school category"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>

            {/* Pagination dots */}
            <div className="flex gap-2" role="tablist" aria-label="School category selection">
              {schools.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full border-2 transition-all ${
                    index === currentIndex 
                      ? "bg-primary border-primary" 
                      : "border-primary/50 bg-transparent"
                  }`}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Go to category ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={currentIndex === schools.length - 1}
              className="slider-control !border-primary !text-primary hover:!bg-primary hover:!text-primary-foreground disabled:opacity-30"
              aria-label="Next school category"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
