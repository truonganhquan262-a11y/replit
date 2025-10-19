import { useState } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SearchFilters } from "@shared/schema";

interface FilterPanelProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDistanceChange = (value: number[]) => {
    onFiltersChange({ ...filters, maxDistance: value[0] });
  };

  const handleRatingChange = (value: number[]) => {
    onFiltersChange({ ...filters, minRating: value[0] });
  };

  const handlePriceChange = (level: number, checked: boolean) => {
    const currentPrices = filters.priceRange || [];
    const newPrices = checked
      ? [...currentPrices, level]
      : currentPrices.filter((p) => p !== level);
    onFiltersChange({ ...filters, priceRange: newPrices.length > 0 ? newPrices : undefined });
  };

  const handleOpenNowChange = (checked: boolean) => {
    onFiltersChange({ ...filters, openNow: checked ? true : undefined });
  };

  const resetFilters = () => {
    onFiltersChange({
      minRating: 4,
      maxDistance: 5,
      priceRange: undefined,
      openNow: undefined,
    });
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-sm font-medium">Distance: {filters.maxDistance} km</Label>
        <Slider
          value={[filters.maxDistance]}
          onValueChange={handleDistanceChange}
          min={1}
          max={10}
          step={0.5}
          className="w-full"
          data-testid="slider-distance"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>1 km</span>
          <span>10 km</span>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Minimum Rating: {filters.minRating}★</Label>
        <Slider
          value={[filters.minRating]}
          onValueChange={handleRatingChange}
          min={0}
          max={5}
          step={0.5}
          className="w-full"
          data-testid="slider-rating"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0★</span>
          <span>5★</span>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Price Range</Label>
        <div className="space-y-2">
          {[1, 2, 3, 4].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={`price-${level}`}
                checked={(filters.priceRange || []).includes(level)}
                onCheckedChange={(checked) => handlePriceChange(level, checked as boolean)}
                data-testid={`checkbox-price-${level}`}
              />
              <label
                htmlFor={`price-${level}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {"$".repeat(level)}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="open-now" className="text-sm font-medium cursor-pointer">
          Open Now
        </Label>
        <Switch
          id="open-now"
          checked={filters.openNow || false}
          onCheckedChange={handleOpenNowChange}
          data-testid="switch-open-now"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button onClick={resetFilters} variant="outline" className="flex-1" data-testid="button-reset-filters">
          Reset
        </Button>
        <Button onClick={() => setIsOpen(false)} className="flex-1" data-testid="button-apply-filters">
          Apply Filters
        </Button>
      </div>
    </div>
  );

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-40 lg:hidden" data-testid="button-open-filters">
          <SlidersHorizontal className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <FilterContent />
        </div>
      </SheetContent>

      <div className="hidden lg:block fixed left-6 top-24 w-72 glass rounded-xl p-6 z-40">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold font-heading">Filters</h3>
          <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
        </div>
        <FilterContent />
      </div>
    </Sheet>
  );
}
