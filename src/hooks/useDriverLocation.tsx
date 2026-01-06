import { useState, useEffect, useCallback } from "react";

interface DriverLocation {
  lat: number;
  lng: number;
  accuracy: number;
  heading: number | null;
  speed: number | null;
  timestamp: number;
}

interface UseDriverLocationReturn {
  location: DriverLocation | null;
  error: string | null;
  isTracking: boolean;
  startTracking: () => void;
  stopTracking: () => void;
}

// Default to Kigali center if geolocation unavailable
const DEFAULT_LOCATION = {
  lat: -1.9403,
  lng: 29.8739,
};

export const useDriverLocation = (): UseDriverLocationReturn => {
  const [location, setLocation] = useState<DriverLocation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [watchId, setWatchId] = useState<number | null>(null);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      // Set default location for demo purposes
      setLocation({
        ...DEFAULT_LOCATION,
        accuracy: 0,
        heading: null,
        speed: null,
        timestamp: Date.now(),
      });
      return;
    }

    setIsTracking(true);
    setError(null);

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 5000,
    };

    const handleSuccess = (position: GeolocationPosition) => {
      setLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
        heading: position.coords.heading,
        speed: position.coords.speed,
        timestamp: position.timestamp,
      });
      setError(null);
    };

    const handleError = (err: GeolocationPositionError) => {
      console.error("Geolocation error:", err);
      let errorMessage = "Unable to get your location";
      
      switch (err.code) {
        case err.PERMISSION_DENIED:
          errorMessage = "Location access denied. Please enable location services.";
          break;
        case err.POSITION_UNAVAILABLE:
          errorMessage = "Location information unavailable";
          break;
        case err.TIMEOUT:
          errorMessage = "Location request timed out";
          break;
      }
      
      setError(errorMessage);
      // Set default location for demo purposes
      setLocation({
        ...DEFAULT_LOCATION,
        accuracy: 0,
        heading: null,
        speed: null,
        timestamp: Date.now(),
      });
    };

    // Get initial position
    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, options);

    // Watch for position updates
    const id = navigator.geolocation.watchPosition(handleSuccess, handleError, options);
    setWatchId(id);
  }, []);

  const stopTracking = useCallback(() => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setIsTracking(false);
  }, [watchId]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [watchId]);

  return {
    location,
    error,
    isTracking,
    startTracking,
    stopTracking,
  };
};
