import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 py-4 px-4 md:px-8"
      role="banner"
    >
      <nav 
        className="container flex items-center justify-between"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-2">
          <span className="font-serif text-xl md:text-2xl font-bold text-accent">
            PSE
          </span>
        </div>
        
        <Button 
          variant="golden" 
          size="lg"
          className="group"
          aria-label="Register for the event"
        >
          <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
          <span>REGISTER NOW</span>
        </Button>
      </nav>
    </header>
  );
}
