import { useState, useEffect } from "react";
import { MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface GeolocationPromptProps {
  onLocationGranted: (coords: { lat: number; lng: number }) => void;
  onLocationDenied: () => void;
}

export function GeolocationPrompt({ onLocationGranted, onLocationDenied }: GeolocationPromptProps) {
  const [show, setShow] = useState(false);
  const [permissionState, setPermissionState] = useState<"prompt" | "granted" | "denied">("prompt");

  useEffect(() => {
    // Check if geolocation permission was already granted
    if ("permissions" in navigator) {
      navigator.permissions.query({ name: "geolocation" }).then((result) => {
        setPermissionState(result.state as any);
        if (result.state === "granted") {
          requestLocation();
        } else if (result.state === "prompt") {
          // Show prompt after a short delay
          setTimeout(() => setShow(true), 1000);
        }
      });
    } else {
      // Fallback for browsers without Permissions API
      setTimeout(() => setShow(true), 1000);
    }
  }, []);

  const requestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          onLocationGranted(coords);
          setShow(false);
          setPermissionState("granted");
        },
        (error) => {
          console.error("Geolocation error:", error);
          onLocationDenied();
          setShow(false);
          setPermissionState("denied");
        }
      );
    } else {
      onLocationDenied();
      setShow(false);
    }
  };

  const handleAllow = () => {
    requestLocation();
  };

  const handleDeny = () => {
    onLocationDenied();
    setShow(false);
    setPermissionState("denied");
  };

  if (!show || permissionState !== "prompt") {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
      <Card className="max-w-md mx-4 shadow-2xl border-2" data-testid="geolocation-prompt">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl font-heading">Cho phép truy cập vị trí</CardTitle>
                <CardDescription className="mt-1">
                  Để tìm các địa điểm gần bạn nhất
                </CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Chúng tôi cần quyền truy cập vị trí của bạn để hiển thị các nhà hàng, tạp hóa và khách sạn gần bạn. 
            Vị trí của bạn sẽ không được lưu trữ hoặc chia sẻ.
          </p>
          <div className="flex gap-3">
            <Button
              onClick={handleAllow}
              className="flex-1"
              size="lg"
              data-testid="button-allow-location"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Cho phép
            </Button>
            <Button
              onClick={handleDeny}
              variant="outline"
              className="flex-1"
              size="lg"
              data-testid="button-deny-location"
            >
              Không cho phép
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
