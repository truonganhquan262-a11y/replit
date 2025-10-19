import { MapPin, Star, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Location } from "@shared/schema";

interface LocationCardProps {
  location: Location;
  onClick?: () => void;
}

export function LocationCard({ location, onClick }: LocationCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-muted-foreground/30"
        }`}
      />
    ));
  };

  const renderPriceLevel = (level: number) => {
    return Array.from({ length: 4 }).map((_, i) => (
      <DollarSign
        key={i}
        className={`h-3 w-3 inline ${
          i < level ? "text-foreground" : "text-muted-foreground/30"
        }`}
      />
    ));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "restaurant":
        return "bg-primary/10 text-primary";
      case "grocery":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400";
      case "hotel":
        return "bg-orange-500/10 text-orange-600 dark:text-orange-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card
      className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer group relative"
      onClick={onClick}
      data-testid={`card-location-${location.id}`}
    >
      <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg z-10 pointer-events-none" />
      <div className="relative aspect-video overflow-hidden">
        {location.imageUrl ? (
          <img
            src={location.imageUrl}
            alt={location.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <MapPin className="h-12 w-12 text-primary/40" />
          </div>
        )}
        <div className="absolute top-3 right-3 backdrop-blur-md bg-background/80 rounded-full px-3 py-1 text-sm font-medium">
          <MapPin className="h-3 w-3 inline mr-1" />
          {location.distance.toFixed(1)} km
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg leading-tight mb-2" data-testid={`text-location-name-${location.id}`}>
            {location.name}
          </h3>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              {renderStars(location.rating)}
            </div>
            <span className="text-sm font-medium" data-testid={`text-rating-${location.id}`}>
              {location.rating.toFixed(1)}
            </span>
            <span className="text-sm text-muted-foreground">
              ({location.reviewCount})
            </span>
          </div>
        </div>

        {location.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {location.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className={getCategoryColor(location.category)}>
              {location.category}
            </Badge>
            {location.isOpen !== undefined && (
              <Badge variant={location.isOpen ? "default" : "secondary"}>
                {location.isOpen ? "Open" : "Closed"}
              </Badge>
            )}
          </div>
          <div className="text-sm font-medium">
            {renderPriceLevel(location.priceLevel)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
