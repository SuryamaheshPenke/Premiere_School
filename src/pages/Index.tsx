import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrustSection } from "@/components/TrustSection";
import { SchoolLogosSection } from "@/components/SchoolLogosSection";
import { ChooseSchoolSection } from "@/components/ChooseSchoolSection";
import { ExhibitionSection } from "@/components/ExhibitionSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Premier Schools Exhibition 2025 | Discover Top 30+ Schools in Gurugram</title>
        <meta 
          name="description" 
          content="Join the Premier Schools Exhibition on 2-3 August 2025 at Apparel House, Gurugram. Meet 30+ top schools, get admission counseling, and find the perfect school for your child." 
        />
        <meta name="keywords" content="schools exhibition, Gurugram schools, school admission, education fair, premier schools, school selection" />
        <link rel="canonical" href="https://pse.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Premier Schools Exhibition 2025 | Top 30+ Schools" />
        <meta property="og:description" content="Discover Gurugram's top schools at one place. 2-3 August 2025 at Apparel House." />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Premier Schools Exhibition 2025" />
        <meta name="twitter:description" content="Discover Gurugram's top 30+ schools at one place." />
      </Helmet>

      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />
      
      <main id="main-content" role="main">
        <HeroSection />
        <TrustSection />
        <SchoolLogosSection />
        <ChooseSchoolSection />
        <ExhibitionSection />
      </main>

      <Footer />
    </>
  );
};

export default Index;
