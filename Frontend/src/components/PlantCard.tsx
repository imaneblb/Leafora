import { cn } from "@/lib/utils";

export interface Plant {
  name: string;
  suitability: number;
  sustainability: number;
  image: string;
  description?: string;
}

const suitabilityColor = (score: number) => {
  if (score >= 75) return "bg-success/15 text-success border-success/20";
  if (score >= 50) return "bg-warning/15 text-warning border-warning/20";
  return "bg-destructive/15 text-destructive border-destructive/20";
};

const PlantCard = ({ plant, index }: { plant: Plant; index: number }) => {
  
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80";
  };

  return (
    <div
      className="group overflow-hidden rounded-lg border bg-card shadow-sm hover:shadow-md transition-all duration-300 opacity-0 animate-fade-in-up"
      style={{ 
        animationDelay: `${index * 150}ms`,
      }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={plant.image}
          alt={plant.name}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="p-4 space-y-3">
        <h3 className="font-heading text-lg font-bold text-foreground flex items-center gap-2">
          🌿 {plant.name}
        </h3>

        {plant.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {plant.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          <span className={cn(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
            suitabilityColor(plant.suitability)
          )}>
            📊 {plant.suitability}% Match
          </span>
          
          <span className="inline-flex items-center rounded-full border border-secondary bg-secondary/30 px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
            🌍 {plant.sustainability}% Eco
          </span>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;