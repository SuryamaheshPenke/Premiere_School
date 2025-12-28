import laurelLeft from "@/assets/laurel-left.png";

interface StatItemProps {
  value: string;
  label: string;
  sublabel?: string;
}

const stats: StatItemProps[] = [
  { value: "1 Million+", label: "Trusted by", sublabel: "Parents" },
  { value: "22+", label: "Years", sublabel: "of Legacy" },
  { value: "500+", label: "Participating", sublabel: "Schools" },
  { value: "17 Cities", label: "Across the", sublabel: "Globe" },
];

function StatItem({ value, label, sublabel }: StatItemProps) {
  return (
    <div className="relative flex flex-col items-center text-center px-4 py-6 group">
      {/* Laurel decoration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
        <img 
          src={laurelLeft} 
          alt="" 
          aria-hidden="true"
          className="w-32 h-32 object-contain"
        />
      </div>
      
      <div className="relative z-10">
        <p className="text-sm text-muted-foreground mb-1">{label}</p>
        <p className="font-serif text-2xl md:text-3xl font-bold text-primary">{value}</p>
        {sublabel && (
          <p className="text-sm text-muted-foreground mt-1">{sublabel}</p>
        )}
      </div>
    </div>
  );
}

export function TrustSection() {
  return (
    <section 
      className="py-12 md:py-16 bg-background"
      aria-label="Trust statistics"
    >
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
