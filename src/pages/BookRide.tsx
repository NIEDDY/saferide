import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Car, MapPin, Navigation, Clock, CreditCard, Shield, ArrowRight, Phone, Loader2 } from "lucide-react";
import { GoogleMapView } from "@/components/GoogleMap";
import { useGooglePlaces, PlacePrediction } from "@/hooks/useGooglePlaces";

type RideType = "drive_my_car" | "pick_me_up";

interface Location {
  lat: number;
  lng: number;
  address: string;
}

const BookRide = () => {
  const [rideType, setRideType] = useState<RideType>("pick_me_up");
  const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
  const [dropoffLocation, setDropoffLocation] = useState<Location | null>(null);
  const [pickupInput, setPickupInput] = useState("");
  const [dropoffInput, setDropoffInput] = useState("");
  const [selectMode, setSelectMode] = useState<"pickup" | "dropoff" | null>(null);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);
  
  const { predictions, loading: placesLoading, searchPlaces, getPlaceDetails, clearPredictions } = useGooglePlaces();
  
  const pickupRef = useRef<HTMLDivElement>(null);
  const dropoffRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickupRef.current && !pickupRef.current.contains(e.target as Node)) {
        setShowPickupSuggestions(false);
      }
      if (dropoffRef.current && !dropoffRef.current.contains(e.target as Node)) {
        setShowDropoffSuggestions(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handlePickupInputChange = (value: string) => {
    setPickupInput(value);
    setShowPickupSuggestions(true);
    searchPlaces(value);
  };

  const handleDropoffInputChange = (value: string) => {
    setDropoffInput(value);
    setShowDropoffSuggestions(true);
    searchPlaces(value);
  };

  const handleSelectPrediction = async (prediction: PlacePrediction, type: "pickup" | "dropoff") => {
    const details = await getPlaceDetails(prediction.placeId);
    
    if (details) {
      if (type === "pickup") {
        setPickupLocation(details);
        setPickupInput(prediction.mainText);
        setShowPickupSuggestions(false);
      } else {
        setDropoffLocation(details);
        setDropoffInput(prediction.mainText);
        setShowDropoffSuggestions(false);
      }
    }
    
    clearPredictions();
  };

  const handleMapLocationSelect = (location: Location, type: "pickup" | "dropoff") => {
    if (type === "pickup") {
      setPickupLocation(location);
      setPickupInput(location.address);
    } else {
      setDropoffLocation(location);
      setDropoffInput(location.address);
    }
    setSelectMode(null);
  };

  const toggleSelectMode = (mode: "pickup" | "dropoff") => {
    setSelectMode(selectMode === mode ? null : mode);
  };

  // Calculate estimated fare based on distance
  const calculateFare = () => {
    if (!pickupLocation || !dropoffLocation) return null;
    
    // Simple distance calculation (Haversine formula approximation)
    const R = 6371; // km
    const dLat = (dropoffLocation.lat - pickupLocation.lat) * Math.PI / 180;
    const dLon = (dropoffLocation.lng - pickupLocation.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(pickupLocation.lat * Math.PI / 180) * Math.cos(dropoffLocation.lat * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    // Base fare: 1000 RWF + 500 RWF per km
    const fare = Math.round((1000 + distance * 500) / 100) * 100;
    const time = Math.round(distance * 3 + 5); // Approximate time in minutes
    
    return { fare, distance: distance.toFixed(1), time };
  };

  const fareDetails = calculateFare();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                Book Your <span className="text-gradient">Safe Ride</span>
              </h1>
              <p className="text-muted-foreground mb-8">
                Get a verified driver in minutes. Your safety is our priority.
              </p>

              {/* Ride Type Selection */}
              <div className="glass-card p-2 rounded-2xl mb-6">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setRideType("pick_me_up")}
                    className={`flex items-center justify-center gap-3 p-4 rounded-xl transition-all ${
                      rideType === "pick_me_up"
                        ? "bg-primary text-primary-foreground shadow-glow"
                        : "hover:bg-secondary/50"
                    }`}
                  >
                    <Navigation className="w-5 h-5" />
                    <span className="font-medium">Pick Me Up</span>
                  </button>
                  <button
                    onClick={() => setRideType("drive_my_car")}
                    className={`flex items-center justify-center gap-3 p-4 rounded-xl transition-all ${
                      rideType === "drive_my_car"
                        ? "bg-primary text-primary-foreground shadow-glow"
                        : "hover:bg-secondary/50"
                    }`}
                  >
                    <Car className="w-5 h-5" />
                    <span className="font-medium">Drive My Car</span>
                  </button>
                </div>
              </div>

              {/* Map Selection Mode Indicator */}
              {selectMode && (
                <div className="mb-4 p-3 rounded-xl bg-accent/20 border border-accent/30 text-accent text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Click on the map to select {selectMode} location
                </div>
              )}

              {/* Location Inputs */}
              <div className="space-y-4 mb-6">
                {/* Pickup Input */}
                <div className="glass-card p-4 rounded-xl relative" ref={pickupRef}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground">Pickup Location</label>
                      <input
                        type="text"
                        placeholder="Where are you?"
                        value={pickupInput}
                        onChange={(e) => handlePickupInputChange(e.target.value)}
                        onFocus={() => setShowPickupSuggestions(true)}
                        className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <button 
                      onClick={() => toggleSelectMode("pickup")}
                      className={`p-2 rounded-lg transition-colors ${
                        selectMode === "pickup" 
                          ? "bg-accent text-accent-foreground" 
                          : "hover:bg-secondary"
                      }`}
                    >
                      <MapPin className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Pickup Suggestions */}
                  {showPickupSuggestions && predictions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
                      {predictions.map((prediction) => (
                        <button
                          key={prediction.placeId}
                          onClick={() => handleSelectPrediction(prediction, "pickup")}
                          className="w-full px-4 py-3 text-left hover:bg-secondary/50 flex items-center gap-3 transition-colors"
                        >
                          <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">{prediction.mainText}</div>
                            <div className="text-xs text-muted-foreground">{prediction.secondaryText}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Dropoff Input */}
                <div className="glass-card p-4 rounded-xl relative" ref={dropoffRef}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground">Dropoff Location</label>
                      <input
                        type="text"
                        placeholder="Where to?"
                        value={dropoffInput}
                        onChange={(e) => handleDropoffInputChange(e.target.value)}
                        onFocus={() => setShowDropoffSuggestions(true)}
                        className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <button 
                      onClick={() => toggleSelectMode("dropoff")}
                      className={`p-2 rounded-lg transition-colors ${
                        selectMode === "dropoff" 
                          ? "bg-primary text-primary-foreground" 
                          : "hover:bg-secondary"
                      }`}
                    >
                      <MapPin className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Dropoff Suggestions */}
                  {showDropoffSuggestions && predictions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
                      {predictions.map((prediction) => (
                        <button
                          key={prediction.placeId}
                          onClick={() => handleSelectPrediction(prediction, "dropoff")}
                          className="w-full px-4 py-3 text-left hover:bg-secondary/50 flex items-center gap-3 transition-colors"
                        >
                          <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">{prediction.mainText}</div>
                            <div className="text-xs text-muted-foreground">{prediction.secondaryText}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Price Estimate */}
              <div className="glass-card p-6 rounded-xl mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Estimated Price</span>
                  <span className="text-2xl font-bold text-gradient">
                    {fareDetails ? `${fareDetails.fare.toLocaleString()} RWF` : "-- RWF"}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {fareDetails ? `~${fareDetails.time} min` : "-- min"}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {fareDetails ? `${fareDetails.distance} km` : "-- km"}
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="glass-card p-4 rounded-xl mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FFCC00] flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-medium">MTN Mobile Money</div>
                      <div className="text-sm text-muted-foreground">078 XXX XXX</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Change</Button>
                </div>
              </div>

              {/* Book Button */}
              <Button 
                variant="hero" 
                size="xl" 
                className="w-full group"
                disabled={!pickupLocation || !dropoffLocation}
              >
                Book Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              {/* USSD Option */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">No internet? Book via USSD</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-foreground font-mono">
                  <Phone className="w-4 h-4" />
                  *789#
                </div>
              </div>
            </motion.div>

            {/* Right - Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-card p-4 rounded-3xl sticky top-32">
                {/* Real Google Map */}
                <div className="relative h-[500px] rounded-2xl overflow-hidden">
                  <GoogleMapView
                    pickup={pickupLocation}
                    dropoff={dropoffLocation}
                    selectMode={selectMode}
                    onPickupSelect={(loc) => handleMapLocationSelect(loc, "pickup")}
                    onDropoffSelect={(loc) => handleMapLocationSelect(loc, "dropoff")}
                    showDrivers={true}
                  />
                </div>

                {/* Available Drivers Info */}
                <div className="mt-4 p-4 rounded-xl bg-secondary/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium">12 Drivers Nearby</div>
                      <div className="text-sm text-muted-foreground">Avg. 4 min pickup time</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gradient">⭐ 4.9</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookRide;
