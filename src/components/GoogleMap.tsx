import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { GoogleMap as GoogleMapComponent, Marker, DirectionsRenderer } from "@react-google-maps/api";
import { useGoogleMaps } from "@/components/GoogleMapsProvider";

interface GoogleMapProps {
  pickup?: { lat: number; lng: number } | null;
  dropoff?: { lat: number; lng: number } | null;
  onPickupSelect?: (location: { lat: number; lng: number; address: string }) => void;
  onDropoffSelect?: (location: { lat: number; lng: number; address: string }) => void;
  selectMode?: "pickup" | "dropoff" | null;
  showDrivers?: boolean;
}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

// Kigali, Rwanda center
const defaultCenter = {
  lat: -1.9403,
  lng: 29.8739,
};

// Simulated nearby drivers
const nearbyDrivers = [
  { id: 1, lat: -1.9350, lng: 29.8800 },
  { id: 2, lat: -1.9450, lng: 29.8650 },
  { id: 3, lat: -1.9380, lng: 29.8780 },
];

// Inner component that renders after Google Maps is loaded
const MapContent = ({
  pickup,
  dropoff,
  onPickupSelect,
  onDropoffSelect,
  selectMode,
  showDrivers = true,
}: GoogleMapProps) => {
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);

  const mapOptions = useMemo<google.maps.MapOptions>(() => ({
    disableDefaultUI: false,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    styles: [
      {
        featureType: "all",
        elementType: "geometry",
        stylers: [{ saturation: -80 }],
      },
      {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ lightness: 100 }, { visibility: "simplified" }],
      },
      {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#a3ccff" }],
      },
    ],
  }), []);

  // Calculate route when both pickup and dropoff are set
  useEffect(() => {
    if (pickup && dropoff && mapRef.current) {
      const directionsService = new google.maps.DirectionsService();
      
      directionsService.route(
        {
          origin: pickup,
          destination: dropoff,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === google.maps.DirectionsStatus.OK && result) {
            setDirections(result);
          } else {
            console.error("Directions request failed:", status);
          }
        }
      );
    } else {
      setDirections(null);
    }
  }, [pickup, dropoff]);

  const onMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  const handleMapClick = useCallback(
    async (e: google.maps.MapMouseEvent) => {
      if (!e.latLng || !selectMode) return;

      const lat = e.latLng.lat();
      const lng = e.latLng.lng();
      
      // Reverse geocode to get address
      const geocoder = new google.maps.Geocoder();
      try {
        const response = await geocoder.geocode({ location: { lat, lng } });
        const address = response.results[0]?.formatted_address || "Selected location";
        
        const locationData = { lat, lng, address };
        
        if (selectMode === "pickup" && onPickupSelect) {
          onPickupSelect(locationData);
        } else if (selectMode === "dropoff" && onDropoffSelect) {
          onDropoffSelect(locationData);
        }
      } catch (err) {
        console.error("Geocoding failed:", err);
      }
    },
    [selectMode, onPickupSelect, onDropoffSelect]
  );

  const pickupIcon = useMemo(() => ({
    path: google.maps.SymbolPath.CIRCLE,
    scale: 12,
    fillColor: "#22c55e",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 3,
  }), []);

  const dropoffIcon = useMemo(() => ({
    path: google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
    scale: 6,
    fillColor: "#f97316",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 2,
  }), []);

  const driverIcon = useMemo(() => ({
    path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z",
    scale: 1.5,
    fillColor: "#3b82f6",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 1,
    anchor: new google.maps.Point(12, 22),
  }), []);

  return (
    <GoogleMapComponent
      mapContainerStyle={mapContainerStyle}
      center={pickup || defaultCenter}
      zoom={14}
      options={mapOptions}
      onLoad={onMapLoad}
      onClick={handleMapClick}
    >
      {/* Pickup Marker */}
      {pickup && (
        <Marker position={pickup} icon={pickupIcon} />
      )}

      {/* Dropoff Marker */}
      {dropoff && (
        <Marker position={dropoff} icon={dropoffIcon} />
      )}

      {/* Nearby Drivers */}
      {showDrivers &&
        nearbyDrivers.map((driver) => (
          <Marker
            key={driver.id}
            position={{ lat: driver.lat, lng: driver.lng }}
            icon={driverIcon}
          />
        ))}

      {/* Route */}
      {directions && (
        <DirectionsRenderer
          directions={directions}
          options={{
            polylineOptions: {
              strokeColor: "#f97316",
              strokeWeight: 4,
              strokeOpacity: 0.8,
            },
            suppressMarkers: true,
          }}
        />
      )}
    </GoogleMapComponent>
  );
};

export const GoogleMapView = (props: GoogleMapProps) => {
  const { isLoaded, isApiKeyLoading, apiKeyError, loadError } = useGoogleMaps();

  if (isApiKeyLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-secondary rounded-2xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (apiKeyError || loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-secondary rounded-2xl">
        <p className="text-muted-foreground">{apiKeyError || "Failed to load map"}</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-secondary rounded-2xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return <MapContent {...props} />;
};
