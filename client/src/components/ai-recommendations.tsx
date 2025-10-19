import { Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface AIRecommendation {
  name: string;
  reason: string;
  category: string;
}

interface AIRecommendationsProps {
  recommendations: AIRecommendation[];
  isLoading?: boolean;
  personalizedMessage?: string;
}

export function AIRecommendations({
  recommendations,
  isLoading,
  personalizedMessage,
}: AIRecommendationsProps) {
  if (isLoading) {
    return (
      <div className="w-full relative rounded-xl mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl" />
        <div className="relative glass rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-heading font-semibold">AI Recommendations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-4 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0 && !personalizedMessage) {
    return null;
  }

  if (recommendations.length === 0 && personalizedMessage) {
    return (
      <div className="w-full relative rounded-xl mb-8" data-testid="section-ai-recommendations">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl" />
        <div className="relative glass rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-heading font-semibold">AI Recommendations</h2>
          </div>
          <p className="text-sm text-muted-foreground">{personalizedMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative rounded-xl mb-8" data-testid="section-ai-recommendations">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl" />
      <div className="relative glass rounded-xl p-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-heading font-semibold">Recommended for You</h2>
        </div>
        {personalizedMessage && (
          <p className="text-sm text-muted-foreground mb-4">{personalizedMessage}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => (
            <Card key={index} className="hover-elevate active-elevate-2" data-testid={`card-recommendation-${index}`}>
              <CardContent className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-base leading-tight" data-testid={`text-recommendation-name-${index}`}>
                    {rec.name}
                  </h3>
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {rec.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {rec.reason}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
