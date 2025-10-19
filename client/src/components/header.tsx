import { MapPin, Utensils, ShoppingCart, Hotel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { CategoryType } from "@shared/schema";

interface HeaderProps {
  selectedCategory: CategoryType | null;
  onCategoryChange: (category: CategoryType | null) => void;
}

export function Header({ selectedCategory, onCategoryChange }: HeaderProps) {
  const categories = [
    { value: "restaurant" as CategoryType, label: "Restaurants", icon: Utensils },
    { value: "grocery" as CategoryType, label: "Groceries", icon: ShoppingCart },
    { value: "hotel" as CategoryType, label: "Hotels", icon: Hotel },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass border-0">
      <div className="container flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-2">
          <MapPin className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-heading font-semibold">TravelAI</h1>
        </div>

        <div className="flex items-center gap-2">
          {categories.map(({ value, label, icon: Icon }) => (
            <Button
              key={value}
              variant={selectedCategory === value ? "default" : "ghost"}
              size="sm"
              onClick={() => onCategoryChange(selectedCategory === value ? null : value)}
              data-testid={`button-category-${value}`}
              className="gap-2"
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </Button>
          ))}
        </div>

        <ThemeToggle />
      </div>
    </header>
  );
}
