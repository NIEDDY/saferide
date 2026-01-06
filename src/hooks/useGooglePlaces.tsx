import { useState, useCallback } from "react";

export interface PlacePrediction {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
}

export interface PlaceDetails {
  lat: number;
  lng: number;
  address: string;
}

export const useGooglePlaces = () => {
  const [predictions, setPredictions] = useState<PlacePrediction[]>([]);
  const [loading, setLoading] = useState(false);

  const searchPlaces = useCallback(async (input: string) => {
    if (!input || input.length < 2) {
      setPredictions([]);
      return;
    }

    if (!window.google?.maps?.places) {
      console.error("Google Places API not loaded");
      return;
    }

    setLoading(true);
    
    const autocompleteService = new google.maps.places.AutocompleteService();
    
    try {
      const response = await autocompleteService.getPlacePredictions({
        input,
        componentRestrictions: { country: "rw" }, // Restrict to Rwanda
        types: ["establishment", "geocode"],
      });

      const formattedPredictions: PlacePrediction[] = response.predictions.map((p) => ({
        placeId: p.place_id,
        description: p.description,
        mainText: p.structured_formatting.main_text,
        secondaryText: p.structured_formatting.secondary_text || "",
      }));

      setPredictions(formattedPredictions);
    } catch (err) {
      console.error("Place search failed:", err);
      setPredictions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const getPlaceDetails = useCallback(async (placeId: string): Promise<PlaceDetails | null> => {
    if (!window.google?.maps?.places) {
      console.error("Google Places API not loaded");
      return null;
    }

    const geocoder = new google.maps.Geocoder();
    
    try {
      const response = await geocoder.geocode({ placeId });
      
      if (response.results[0]) {
        const { lat, lng } = response.results[0].geometry.location;
        return {
          lat: lat(),
          lng: lng(),
          address: response.results[0].formatted_address,
        };
      }
    } catch (err) {
      console.error("Failed to get place details:", err);
    }
    
    return null;
  }, []);

  const clearPredictions = useCallback(() => {
    setPredictions([]);
  }, []);

  return {
    predictions,
    loading,
    searchPlaces,
    getPlaceDetails,
    clearPredictions,
  };
};
