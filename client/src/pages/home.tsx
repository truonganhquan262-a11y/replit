import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FilterPanel } from "@/components/filter-panel";
import { LocationCard } from "@/components/location-card";
import { MapView } from "@/components/map-view";
import { AIRecommendations } from "@/components/ai-recommendations";
import { LocationDetailModal } from "@/components/location-detail-modal";
import { GeolocationPrompt } from "@/components/geolocation-prompt";
import { Skeleton } from "@/components/ui/skeleton";
import { CategoryType, Location, SearchFilters } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [filters, setFilters] = useState<SearchFilters>({
    minRating: 4,
    maxDistance: 5,
  });
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userLocation, setUserLocation] = useState({ lat: 10.762622, lng: 106.660172 });
  const [locationPermissionAsked, setLocationPermissionAsked] = useState(false);

  const mapSectionRef = useRef<HTMLDivElement>(null);
  const locationCardsRef = useRef<HTMLDivElement>(null);
  const aiSectionRef = useRef<HTMLDivElement>(null);

  const handleLocationGranted = (coords: { lat: number; lng: number }) => {
    setUserLocation(coords);
    setLocationPermissionAsked(true);
  };

  const handleLocationDenied = () => {
    setLocationPermissionAsked(true);
  };

  const { data: locations = [], isLoading: locationsLoading } = useQuery<Location[]>({
    queryKey: ["/api/locations", selectedCategory, filters, searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams();
      
      if (selectedCategory) params.append("category", selectedCategory);
      if (filters.minRating) params.append("minRating", filters.minRating.toString());
      if (filters.maxDistance) params.append("maxDistance", filters.maxDistance.toString());
      if (filters.priceRange && filters.priceRange.length > 0) {
        params.append("priceRange", filters.priceRange.join(","));
      }
      if (filters.openNow) params.append("openNow", "true");
      if (searchQuery) params.append("search", searchQuery);

      const url = `/api/locations?${params.toString()}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch locations");
      return response.json();
    },
  });

  const { data: aiRecommendations, isLoading: aiLoading, mutate: getRecommendations, error: aiError } = useMutation({
    mutationFn: async () => {
      try {
        const response = await apiRequest("POST", "/api/recommendations", {
          currentLocation: userLocation,
          category: selectedCategory || undefined,
        });
        return response;
      } catch (error) {
        console.error("AI recommendations unavailable:", error);
        return null;
      }
    },
  });

  useEffect(() => {
    getRecommendations();
  }, [selectedCategory]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (mapSectionRef.current) {
        gsap.fromTo(
          mapSectionRef.current,
          {
            opacity: 0,
            y: 60,
            scale: 0.95,
          },
          {
            scrollTrigger: {
              trigger: mapSectionRef.current,
              start: "top 80%",
              end: "top 50%",
              scrub: 1,
            },
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power2.out",
          }
        );
      }

      if (aiSectionRef.current) {
        gsap.fromTo(
          aiSectionRef.current,
          {
            opacity: 0,
            y: 40,
          },
          {
            scrollTrigger: {
              trigger: aiSectionRef.current,
              start: "top 85%",
              end: "top 60%",
              scrub: 1,
            },
            opacity: 1,
            y: 0,
            ease: "power2.out",
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion || !locationCardsRef.current || locationsLoading || locations.length === 0) return;

    const ctx = gsap.context(() => {
      const cards = locationCardsRef.current?.querySelectorAll(".location-card");
      
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 60,
            rotationX: 10,
            scale: 0.9,
          },
          {
            scrollTrigger: {
              trigger: locationCardsRef.current,
              start: "top 85%",
              end: "top 40%",
              scrub: 1,
            },
            opacity: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            stagger: 0.1,
            ease: "power2.out",
          }
        );
      }
    }, locationCardsRef);

    return () => ctx.revert();
  }, [locations, locationsLoading]);

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location);
    setIsDetailModalOpen(true);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const LocationsGrid = () => {
    if (locationsLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-video rounded-xl" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (locations.length === 0) {
      return (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">
            No locations found matching your filters.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Try adjusting your search criteria.
          </p>
        </div>
      );
    }

    return (
      <div ref={locationCardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1000px" }}>
        {locations.map((location) => (
          <div key={location.id} className="location-card" style={{ willChange: "transform, opacity" }}>
            <LocationCard
              location={location}
              onClick={() => handleLocationClick(location)}
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {!locationPermissionAsked && (
        <GeolocationPrompt
          onLocationGranted={handleLocationGranted}
          onLocationDenied={handleLocationDenied}
        />
      )}

      <Header
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <HeroSection onSearch={handleSearch} />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {!aiLoading && aiRecommendations && (
          <div ref={aiSectionRef} style={{ willChange: "transform, opacity" }}>
            <AIRecommendations
              recommendations={aiRecommendations.recommendations || []}
              isLoading={false}
              personalizedMessage={aiRecommendations.personalizedMessage}
            />
          </div>
        )}

        <div ref={mapSectionRef} className="mb-8" style={{ willChange: "transform, opacity" }}>
          <MapView
            locations={locations}
            center={userLocation}
            onLocationClick={handleLocationClick}
          />
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-heading font-semibold mb-2">
            {searchQuery
              ? `Search results for "${searchQuery}"`
              : selectedCategory
              ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}s Near You`
              : "Discover Places Near You"}
          </h2>
          <p className="text-muted-foreground">
            {locationsLoading ? (
              <Skeleton className="h-5 w-48 inline-block" />
            ) : (
              <>Found {locations.length} locations within {filters.maxDistance} km</>
            )}
          </p>
        </div>

        <LocationsGrid />
      </div>

      <FilterPanel filters={filters} onFiltersChange={setFilters} />

      <LocationDetailModal
        location={selectedLocation}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />
    </div>
  );
}
