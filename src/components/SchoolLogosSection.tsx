import { useRef, useState } from "react";

// Import school logos
import dpsLogo from "@/assets/logos/dps-international.png";
import ryanLogo from "@/assets/logos/ryan-international.png";
import amityLogo from "@/assets/logos/amity-international.png";
import pathwaysLogo from "@/assets/logos/pathways-school.png";
import shriRamLogo from "@/assets/logos/shri-ram-school.png";
import heritageLogo from "@/assets/logos/heritage-xperiential.png";
import scottishLogo from "@/assets/logos/scottish-high.png";
import gdGoenkaLogo from "@/assets/logos/gd-goenka.png";
import lotusValleyLogo from "@/assets/logos/lotus-valley.png";
import suncityLogo from "@/assets/logos/suncity-school.png";
import manavRachnaLogo from "@/assets/logos/manav-rachna.png";
import presidiumLogo from "@/assets/logos/presidium-school.png";

const schoolLogos = [
  { name: "DPS International", id: 1, logo: dpsLogo },
  { name: "Ryan International", id: 2, logo: ryanLogo },
  { name: "Amity International", id: 3, logo: amityLogo },
  { name: "Pathways School", id: 4, logo: pathwaysLogo },
  { name: "The Shri Ram School", id: 5, logo: shriRamLogo },
  { name: "Heritage Xperiential", id: 6, logo: heritageLogo },
  { name: "Scottish High", id: 7, logo: scottishLogo },
  { name: "GD Goenka", id: 8, logo: gdGoenkaLogo },
  { name: "Lotus Valley", id: 9, logo: lotusValleyLogo },
  { name: "Suncity School", id: 10, logo: suncityLogo },
  { name: "Manav Rachna", id: 11, logo: manavRachnaLogo },
  { name: "Presidium School", id: 12, logo: presidiumLogo },
];

function LogoCard({ name, logo }: { name: string; logo: string }) {
  return (
    <figure 
      className="school-logo-card flex items-center justify-center h-20 w-44 md:h-24 md:w-52 bg-card rounded-xl border border-border/30 px-4 mx-3 flex-shrink-0 hover:shadow-lg hover:border-accent/30 transition-all duration-300"
    >
      <img 
        src={logo} 
        alt={`${name} logo`}
        className="max-h-16 md:max-h-20 w-auto object-contain"
        loading="lazy"
      />
    </figure>
  );
}

export function SchoolLogosSection() {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);

  // Create reversed array for second row without mutating original
  const reversedLogos = [...schoolLogos].reverse();

  return (
    <section 
      className="school-logos-section py-12 md:py-16 bg-muted/30 overflow-hidden"
      aria-labelledby="participating-schools-heading"
    >
      <header className="container mb-8">
        <h2 
          id="participating-schools-heading"
          className="school-logos-section__title font-serif text-2xl md:text-3xl lg:text-4xl text-center text-foreground"
        >
          Participating Schools
        </h2>
        <p className="school-logos-section__subtitle text-center text-muted-foreground mt-2">
          30+ premier schools under one roof
        </p>
      </header>

      {/* Row 1 - Left to Right */}
      <div 
        ref={containerRef}
        className="school-logos-section__row school-logos-section__row--left relative mb-6"
        onMouseEnter={handlePause}
        onMouseLeave={handleResume}
        onFocus={handlePause}
        onBlur={handleResume}
      >
        <div 
          className={`school-logos-section__track flex ${isPaused ? '' : 'animate-scroll-left'}`}
          style={{ width: 'max-content' }}
          role="list"
          aria-label="School logos row 1"
        >
          {[...schoolLogos, ...schoolLogos].map((school, index) => (
            <div key={`row1-${school.id}-${index}`} role="listitem">
              <LogoCard name={school.name} logo={school.logo} />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - Right to Left */}
      <div 
        className="school-logos-section__row school-logos-section__row--right relative"
        onMouseEnter={handlePause}
        onMouseLeave={handleResume}
        onFocus={handlePause}
        onBlur={handleResume}
      >
        <div 
          className={`school-logos-section__track flex ${isPaused ? '' : 'animate-scroll-right'}`}
          style={{ width: 'max-content' }}
          role="list"
          aria-label="School logos row 2"
        >
          {[...reversedLogos, ...reversedLogos].map((school, index) => (
            <div key={`row2-${school.id}-${index}`} role="listitem">
              <LogoCard name={school.name} logo={school.logo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
