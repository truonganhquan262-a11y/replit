import {
  MapPin,
  Star,
  DollarSign,
  Phone,
  Clock,
  X,
  Navigation,
  Globe,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Location } from "@shared/schema";
import { ReviewsSection } from "@/components/reviews-section";

interface LocationDetailModalProps {
  location: Location | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LocationDetailModal({
  location,
  isOpen,
  onClose,
}: LocationDetailModalProps) {
  if (!location) return null;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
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
        className={`h-4 w-4 inline ${
          i < level ? "text-foreground" : "text-muted-foreground/30"
        }`}
      />
    ));
  };

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;
    window.open(url, "_blank");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-location-detail">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading pr-8">
            {location.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {location.imageUrl ? (
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <img
                src={location.imageUrl}
                alt={location.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <MapPin className="h-16 w-16 text-primary/40" />
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {renderStars(location.rating)}
              </div>
              <span className="text-lg font-semibold">
                {location.rating.toFixed(1)}
              </span>
              <span className="text-muted-foreground">
                ({location.reviewCount} reviews)
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="capitalize">
                {location.category}
              </Badge>
              {location.isOpen !== undefined && (
                <Badge variant={location.isOpen ? "default" : "secondary"}>
                  {location.isOpen ? "Open Now" : "Closed"}
                </Badge>
              )}
              <Badge variant="outline">
                {renderPriceLevel(location.priceLevel)}
              </Badge>
            </div>

            {location.description && (
              <p className="text-muted-foreground leading-relaxed">
                {location.description}
              </p>
            )}

            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">{location.address}</p>
                  <p className="text-sm text-primary font-medium mt-1">
                    {location.distance.toFixed(1)} km away
                  </p>
                </div>
              </div>

              {location.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Số điện thoại</p>
                    <a
                      href={`tel:${location.phone}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {location.phone}
                    </a>
                  </div>
                </div>
              )}

              {location.website && (
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Website</p>
                    <a
                      href={location.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      {location.website.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <Button
              onClick={handleGetDirections}
              className="w-full gap-2"
              size="lg"
              data-testid="button-get-directions"
            >
              <Navigation className="h-5 w-5" />
              Chỉ đường
            </Button>

            {location.reviews && location.reviews.length > 0 && (
              <div className="pt-6 border-t">
                <ReviewsSection reviews={location.reviews} />
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
