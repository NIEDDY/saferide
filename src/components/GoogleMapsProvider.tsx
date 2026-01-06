import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { supabase } from "@/integrations/supabase/client";

const libraries: ("places")[] = ["places"];

interface GoogleMapsContextType {
  isLoaded: boolean;
  loadError: Error | undefined;
  isApiKeyLoading: boolean;
  apiKeyError: string | null;
}

const GoogleMapsContext = createContext<GoogleMapsContextType>({
  isLoaded: false,
  loadError: undefined,
  isApiKeyLoading: true,
  apiKeyError: null,
});

export const useGoogleMaps = () => useContext(GoogleMapsContext);

interface GoogleMapsProviderProps {
  children: ReactNode;
}

// Inner component that only mounts after API key is available
const GoogleMapsLoaderProvider = ({ 
  apiKey, 
  children 
}: { 
  apiKey: string; 
  children: ReactNode;
}) => {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries,
    id: "google-maps-script",
  });

  return (
    <GoogleMapsContext.Provider value={{ isLoaded, loadError, isApiKeyLoading: false, apiKeyError: null }}>
      {children}
    </GoogleMapsContext.Provider>
  );
};

export const GoogleMapsProvider = ({ children }: GoogleMapsProviderProps) => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isApiKeyLoading, setIsApiKeyLoading] = useState(true);
  const [apiKeyError, setApiKeyError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApiKey = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("get-maps-key");
        
        if (error) throw error;
        if (data?.apiKey) {
          setApiKey(data.apiKey);
        } else {
          throw new Error("No API key returned");
        }
      } catch (err: any) {
        console.error("Failed to fetch maps API key:", err);
        setApiKeyError("Failed to load map");
      } finally {
        setIsApiKeyLoading(false);
      }
    };

    fetchApiKey();
  }, []);

  // Don't load the Google Maps script until we have the API key
  if (apiKey) {
    return (
      <GoogleMapsLoaderProvider apiKey={apiKey}>
        {children}
      </GoogleMapsLoaderProvider>
    );
  }

  // Provide loading/error state while fetching API key
  return (
    <GoogleMapsContext.Provider value={{ isLoaded: false, loadError: undefined, isApiKeyLoading, apiKeyError }}>
      {children}
    </GoogleMapsContext.Provider>
  );
};
