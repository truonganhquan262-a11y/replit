import OpenAI from "openai";
import { AIRecommendationRequest, CategoryType } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured. AI features are unavailable.");
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function getAIRecommendations(request: AIRecommendationRequest) {
  try {
    const { userPreferences, currentLocation, category } = request;

    const categoryFilter = category ? `Focus on ${category}s.` : "";
    const preferencesText = userPreferences
      ? `User preferences: ${JSON.stringify(userPreferences)}`
      : "No user preferences available yet.";

    const prompt = `You are a travel recommendation expert. Based on the following information, suggest 3 high-quality locations near the user.

${preferencesText}
${categoryFilter}

Provide recommendations in JSON format with this structure:
{
  "recommendations": [
    {
      "name": "Location name",
      "reason": "Why this is recommended (one compelling sentence)",
      "category": "restaurant" | "grocery" | "hotel"
    }
  ],
  "personalizedMessage": "A friendly message explaining why these recommendations match the user's interests"
}

Focus on quality, ratings above 4 stars, and personalized reasoning.`;

    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert travel and location recommendation assistant. Provide personalized, high-quality suggestions.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error: any) {
    console.error("AI recommendation error:", error.message);
    throw new Error("Failed to generate AI recommendations");
  }
}

export async function analyzeLocationQuality(locationData: {
  name: string;
  category: CategoryType;
  rating: number;
  reviewCount: number;
  description?: string;
}) {
  try {
    const prompt = `Analyze this location and provide insights about its quality:

Location: ${locationData.name}
Category: ${locationData.category}
Rating: ${locationData.rating}/5
Reviews: ${locationData.reviewCount}
Description: ${locationData.description || "N/A"}

Provide a brief quality assessment in JSON format:
{
  "qualityScore": number (1-10),
  "strengths": ["strength1", "strength2"],
  "highlights": "One sentence highlighting what makes this place special"
}`;

    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a location quality analysis expert.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1024,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result;
  } catch (error: any) {
    console.error("Location analysis error:", error.message);
    return null;
  }
}
