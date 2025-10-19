import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onSearch?: (query: string) => void;
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      if (layer1Ref.current) {
        gsap.to(layer1Ref.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: "50%",
          ease: "none",
        });
      }

      if (layer2Ref.current) {
        gsap.to(layer2Ref.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: "35%",
          rotation: 2,
          ease: "none",
        });
      }

      if (layer3Ref.current) {
        gsap.to(layer3Ref.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: "20%",
          rotation: -1,
          scale: 1.05,
          ease: "none",
        });
      }

      if (layer4Ref.current) {
        gsap.to(layer4Ref.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: "15%",
          ease: "none",
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          opacity: 0,
          y: -50,
          ease: "power2.out",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    if (onSearch && query) {
      onSearch(query);
    }
  };

  return (
    <div ref={heroRef} className="hero-section relative w-full h-[60vh] lg:h-[70vh] overflow-hidden" style={{ perspective: "1000px" }}>
      <div ref={layer1Ref} className="parallax-layer-1 absolute inset-0 will-change-transform" style={{ zIndex: 1 }}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-600 to-orange-500"></div>
      </div>

      <div ref={layer2Ref} className="parallax-layer-2 absolute inset-0 will-change-transform" style={{ zIndex: 2 }}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/30 rounded-full blur-3xl"></div>
      </div>

      <div ref={layer3Ref} className="parallax-layer-3 absolute inset-0 will-change-transform" style={{ zIndex: 3 }}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
      </div>
      
      <div ref={layer4Ref} className="parallax-layer-4 absolute inset-0 will-change-transform" style={{ zIndex: 4 }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      </div>

      <div ref={contentRef} className="hero-content relative h-full flex flex-col items-center justify-center px-4 text-center will-change-transform" style={{ zIndex: 10 }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 max-w-4xl leading-tight">
          Discover Quality Places Near You
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
          Find the best restaurants, groceries, and hotels with AI-powered recommendations
        </p>

        <form onSubmit={handleSearch} className="w-full max-w-2xl">
          <div className="flex gap-2 bg-white/95 backdrop-blur-lg rounded-full p-2 shadow-2xl">
            <Search className="h-10 w-10 text-muted-foreground ml-4" />
            <Input
              type="search"
              name="search"
              placeholder="Search for restaurants, groceries, hotels..."
              className="flex-1 border-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0"
              data-testid="input-hero-search"
            />
            <Button type="submit" size="lg" className="rounded-full px-8" data-testid="button-hero-search">
              Search
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
