import { z } from "zod";

// Location categories
export const categoryTypes = ["restaurant", "grocery", "hotel"] as const;
export type CategoryType = typeof categoryTypes[number];

// Location schema for places discovered through search
// Review schema
export const reviewSchema = z.object({
  id: z.string(),
  userName: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string(),
  date: z.string(),
  helpful: z.number().default(0),
});

export type Review = z.infer<typeof reviewSchema>;

export const locationSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(categoryTypes),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().min(0),
  priceLevel: z.number().min(1).max(4), // 1-4 ($-$$$$)
  distance: z.number(), // in kilometers
  address: z.string(),
  lat: z.number(),
  lng: z.number(),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
  isOpen: z.boolean().optional(),
  phone: z.string().optional(),
  website: z.string().optional(),
  reviews: z.array(reviewSchema).optional(),
});

export type Location = z.infer<typeof locationSchema>;

// User preferences for AI recommendations
export const userPreferencesSchema = z.object({
  favoriteCategories: z.array(z.enum(categoryTypes)).optional(),
  preferredPriceRange: z.array(z.number().min(1).max(4)).optional(),
  cuisinePreferences: z.array(z.string()).optional(),
  searchHistory: z.array(z.string()).optional(),
});

export type UserPreferences = z.infer<typeof userPreferencesSchema>;

// Search filters
export const searchFiltersSchema = z.object({
  category: z.enum(categoryTypes).optional(),
  minRating: z.number().min(0).max(5).default(4),
  maxDistance: z.number().min(1).max(10).default(5), // in km
  priceRange: z.array(z.number().min(1).max(4)).optional(),
  openNow: z.boolean().optional(),
});

export type SearchFilters = z.infer<typeof searchFiltersSchema>;

// AI recommendation request
export const aiRecommendationRequestSchema = z.object({
  userPreferences: userPreferencesSchema.optional(),
  currentLocation: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  category: z.enum(categoryTypes).optional(),
});

export type AIRecommendationRequest = z.infer<typeof aiRecommendationRequestSchema>;

// AI recommendation response
export const aiRecommendationSchema = z.object({
  recommendations: z.array(z.object({
    name: z.string(),
    reason: z.string(),
    category: z.enum(categoryTypes),
  })),
  personalizedMessage: z.string(),
});

export type AIRecommendation = z.infer<typeof aiRecommendationSchema>;
