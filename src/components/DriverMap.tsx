import { useState, useCallback, useRef, useMemo, useEffect } from "react";
import { GoogleMap as GoogleMapComponent, Marker, InfoWindow } from "@react-google-maps/api";
import { useGoogleMaps } from "@/components/GoogleMapsProvider";
import { useDriverLocation } from "@/hooks/useDriverLocation";
import { CheckCircle, XCircle, MapPin, Navigation, User, Locate, AlertCircle } from "lucide-react";

interface RideRequest {
  id: string;
  customer_name: string;
  pickup_location: string;
  dropoff_location: string;
  ride_type: string;
  distance_km: number | null;
  estimated_fare: number | null;
  urgency: string | null;
}

interface DriverMapProps {
  requests: RideRequest[];
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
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

// Simulated coordinates for demo - in production these would come from the database
const getRequestCoordinates = (index: number) => {
  const locations = [
    { lat: -1.9350, lng: 29.8800 },
    { lat: -1.9450, lng: 29.8650 },
    { lat: -1.9380, lng: 29.8780 },
    { lat: -1.9500, lng: 29.8900 },
    { lat: -1.9280, lng: 29.8600 },
  ];
  return locations[index % locations.length];
};

// Inner component that renders after Google Maps is loaded
const MapContent = ({ requests, onAccept, onReject }: DriverMapProps) => {
  const mapRef = useRef<google.maps.Map | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<RideRequest | null>(null);
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number } | null>(null);
  
  // Real-time driver location tracking
  const { location, error: locationError, isTracking, startTracking } = useDriverLocation();

  // Start tracking on component mount
  useEffect(() => {
    startTracking();
  }, [startTracking]);

  // Center map on driver's location when it updates
  useEffect(() => {
    if (location && mapRef.current) {
      mapRef.current.panTo({ lat: location.lat, lng: location.lng });
    }
  }, [location]);

  const driverPosition = location 
    ? { lat: location.lat, lng: location.lng }
    : defaultCenter;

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

  const onMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  const requestIcon = useMemo(() => ({
    path: google.maps.SymbolPath.CIRCLE,
    scale: 14,
    fillColor: "#f97316",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 3,
  }), []);

  const urgentRequestIcon = useMemo(() => ({
    path: google.maps.SymbolPath.CIRCLE,
    scale: 14,
    fillColor: "#ef4444",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 3,
  }), []);

  const driverLocationIcon = useMemo(() => ({
    path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
    scale: 6,
    fillColor: "#22c55e",
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 2,
    rotation: location?.heading || 0,
  }), [location?.heading]);

  const handleMarkerClick = (request: RideRequest, coords: { lat: number; lng: number }) => {
    setSelectedRequest(request);
    setSelectedCoords(coords);
  };

  const centerOnDriver = () => {
    if (mapRef.current && location) {
      mapRef.current.panTo({ lat: location.lat, lng: location.lng });
      mapRef.current.setZoom(15);
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Location Status Indicator */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-md text-sm ${
          isTracking && location 
            ? "bg-green-500 text-white" 
            : locationError 
              ? "bg-amber-500 text-white"
              : "bg-white text-gray-700"
        }`}>
          {isTracking && location ? (
            <>
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>Live tracking</span>
            </>
          ) : locationError ? (
            <>
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs max-w-[150px] truncate">{locationError}</span>
            </>
          ) : (
            <>
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" />
              <span>Getting location...</span>
            </>
          )}
        </div>
        
        {location && (
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-md text-xs text-gray-600">
            <div>Accuracy: ±{Math.round(location.accuracy)}m</div>
            {location.speed !== null && location.speed > 0 && (
              <div>Speed: {Math.round(location.speed * 3.6)} km/h</div>
            )}
          </div>
        )}
      </div>

      {/* Center on Driver Button */}
      <button
        onClick={centerOnDriver}
        className="absolute top-3 right-3 z-10 p-3 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
        title="Center on my location"
      >
        <Locate className="w-5 h-5 text-gray-700" />
      </button>

      <GoogleMapComponent
        mapContainerStyle={mapContainerStyle}
        center={driverPosition}
        zoom={13}
        options={mapOptions}
        onLoad={onMapLoad}
      >
        {/* Driver's current location */}
        <Marker 
          position={driverPosition} 
          icon={driverLocationIcon}
          title="Your location"
          zIndex={1000}
        />
        
        {/* Accuracy circle overlay */}
        {location && location.accuracy > 0 && (
          <Marker
            position={driverPosition}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: Math.min(location.accuracy / 10, 30),
              fillColor: "#22c55e",
              fillOpacity: 0.15,
              strokeColor: "#22c55e",
              strokeWeight: 1,
              strokeOpacity: 0.3,
            }}
          />
        )}

      {/* Ride Request Markers */}
      {requests.map((request, index) => {
        const coords = getRequestCoordinates(index);
        return (
          <Marker
            key={request.id}
            position={coords}
            icon={request.urgency === "high" ? urgentRequestIcon : requestIcon}
            onClick={() => handleMarkerClick(request, coords)}
          />
        );
      })}

      {/* Info Window for selected request */}
      {selectedRequest && selectedCoords && (
        <InfoWindow
          position={selectedCoords}
          onCloseClick={() => {
            setSelectedRequest(null);
            setSelectedCoords(null);
          }}
        >
          <div className="p-2 min-w-[250px]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <User className="w-5 h-5 text-gray-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{selectedRequest.customer_name}</h3>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                  selectedRequest.ride_type === "drive_my_car" 
                    ? "bg-orange-100 text-orange-700" 
                    : "bg-blue-100 text-blue-700"
                }`}>
                  {selectedRequest.ride_type === "drive_my_car" ? "Drive my car" : "Pickup"}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-sm mb-3">
              <div className="flex items-start gap-2">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
                <div className="text-gray-700 flex-1">
                  <span className="text-gray-500">Pickup: </span>
                  {selectedRequest.pickup_location}
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                <div className="text-gray-700 flex-1">
                  <span className="text-gray-500">Dropoff: </span>
                  {selectedRequest.dropoff_location}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm mb-3 text-gray-600">
              {selectedRequest.distance_km && (
                <span>
                  <Navigation className="w-3 h-3 inline mr-1" />
                  {selectedRequest.distance_km} km
                </span>
              )}
              {selectedRequest.estimated_fare && (
                <span className="font-semibold text-orange-600">
                  {selectedRequest.estimated_fare.toLocaleString()} RWF
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  onAccept(selectedRequest.id);
                  setSelectedRequest(null);
                  setSelectedCoords(null);
                }}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                Accept
              </button>
              <button
                onClick={() => {
                  onReject(selectedRequest.id);
                  setSelectedRequest(null);
                  setSelectedCoords(null);
                }}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                <XCircle className="w-4 h-4" />
                Decline
              </button>
            </div>
          </div>
        </InfoWindow>
      )}
      </GoogleMapComponent>
    </div>
  );
};

export const DriverMap = (props: DriverMapProps) => {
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
