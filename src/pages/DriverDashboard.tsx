import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Car, DollarSign, Clock, MapPin, Star, Phone, 
  CheckCircle, XCircle, Navigation, User, TrendingUp,
  Calendar, Wallet, Bell, Settings, LogOut, ChevronRight, Loader2, Map
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useRideRequests } from "@/hooks/useRideRequests";
import { DriverMap } from "@/components/DriverMap";

const earningsData = {
  today: "18,500",
  thisWeek: "124,300",
  thisMonth: "487,200",
  pending: "12,000"
};

const recentTrips = [
  {
    id: "SR-4521",
    customer: "Emmanuel K.",
    pickup: "Club Q, Nyamirambo",
    dropoff: "Kibagabaga",
    amount: "4,500 RWF",
    time: "45 min ago",
    rating: 5,
    type: "Drive my car"
  },
  {
    id: "SR-4518",
    customer: "Grace M.",
    pickup: "Sundowner Bar",
    dropoff: "Remera",
    amount: "3,200 RWF",
    time: "2 hours ago",
    rating: 5,
    type: "Pickup"
  },
  {
    id: "SR-4515",
    customer: "David N.",
    pickup: "Platinum Club",
    dropoff: "Gacuriro",
    amount: "5,800 RWF",
    time: "5 hours ago",
    rating: 4,
    type: "Drive my car"
  }
];

// Removed static incomingRequests - now using real-time data

const DriverDashboard = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState<"requests" | "map" | "trips" | "earnings">("requests");
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { requests, loading, acceptRequest, rejectRequest } = useRideRequests();

  const handleAcceptRide = async (requestId: string) => {
    await acceptRequest(requestId);
  };

  const handleRejectRide = async (requestId: string) => {
    await rejectRequest(requestId);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Back */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Car className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-bold text-gradient">SafeRide</span>
                <span className="text-xs text-muted-foreground block">Driver</span>
              </div>
            </Link>

            {/* Status Toggle */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-secondary/50 px-4 py-2 rounded-xl">
                <span className={`text-sm font-medium ${isOnline ? "text-accent" : "text-muted-foreground"}`}>
                  {isOnline ? "Online" : "Offline"}
                </span>
                <Switch 
                  checked={isOnline} 
                  onCheckedChange={setIsOnline}
                  className="data-[state=checked]:bg-accent"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                {isOnline && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent animate-pulse" />
                )}
              </button>

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center font-bold text-primary-foreground">
                  JM
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Driver Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 rounded-2xl mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-2xl font-bold text-primary-foreground">
                JM
              </div>
              <div>
                <h1 className="text-xl font-bold">Jean-Marie Ndayisaba</h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-medium">4.92 rating</span>
                  <span className="text-border">•</span>
                  <span className="text-sm">342 rides</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-accent/20 text-accent">
                    <CheckCircle className="w-3 h-3" /> Verified
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary">
                    Top Driver
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" asChild>
                <Link to="/driver">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Link>
              </Button>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Today's Earnings", value: `${earningsData.today} RWF`, icon: DollarSign, color: "primary" },
            { label: "This Week", value: `${earningsData.thisWeek} RWF`, icon: TrendingUp, color: "accent" },
            { label: "This Month", value: `${earningsData.thisMonth} RWF`, icon: Calendar, color: "primary" },
            { label: "Pending Payout", value: `${earningsData.pending} RWF`, icon: Wallet, color: "accent" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-4 rounded-xl"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                stat.color === "primary" ? "bg-primary/10" : "bg-accent/10"
              }`}>
                <stat.icon className={`w-5 h-5 ${
                  stat.color === "primary" ? "text-primary" : "text-accent"
                }`} />
              </div>
              <div className="text-lg font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: "requests", label: "Ride Requests", count: requests.length },
            { id: "map", label: "Map View", count: requests.length },
            { id: "trips", label: "Recent Trips", count: recentTrips.length },
            { id: "earnings", label: "Earnings", count: null }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {tab.label}
              {tab.count !== null && (
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id 
                    ? "bg-primary-foreground/20" 
                    : "bg-primary/20 text-primary"
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* Ride Requests */}
          {activeTab === "requests" && (
            <motion.div
              key="requests"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {!isOnline ? (
                <div className="glass-card p-12 rounded-2xl text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                    <Car className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">You're Offline</h3>
                  <p className="text-muted-foreground mb-4">Go online to start receiving ride requests</p>
                  <Button variant="hero" onClick={() => setIsOnline(true)}>
                    Go Online
                  </Button>
                </div>
              ) : loading ? (
                <div className="glass-card p-12 rounded-2xl text-center">
                  <Loader2 className="w-8 h-8 mx-auto mb-4 text-primary animate-spin" />
                  <h3 className="text-lg font-semibold mb-2">Loading Requests...</h3>
                </div>
              ) : requests.length === 0 ? (
                <div className="glass-card p-12 rounded-2xl text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                    <Navigation className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Waiting for Requests</h3>
                  <p className="text-muted-foreground">New ride requests will appear here in real-time</p>
                </div>
              ) : (
                requests.map((request, index) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`glass-card p-6 rounded-2xl border-l-4 ${
                      request.urgency === "high" ? "border-l-primary" : "border-l-accent"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                            <User className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{request.customer_name}</h3>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                              request.ride_type === "drive_my_car" 
                                ? "bg-primary/20 text-primary" 
                                : "bg-accent/20 text-accent"
                            }`}>
                              {request.ride_type === "drive_my_car" ? "Drive my car" : "Pickup"}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mt-0.5">
                              <div className="w-2 h-2 rounded-full bg-accent" />
                            </div>
                            <div>
                              <span className="text-muted-foreground">Pickup: </span>
                              <span className="font-medium">{request.pickup_location}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-5 h-5 text-primary" />
                            <div>
                              <span className="text-muted-foreground">Dropoff: </span>
                              <span className="font-medium">{request.dropoff_location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mt-3 text-sm">
                          {request.distance_km && (
                            <span className="text-muted-foreground">
                              <Navigation className="w-4 h-4 inline mr-1" />
                              {request.distance_km} km
                            </span>
                          )}
                          {request.estimated_fare && (
                            <span className="font-semibold text-gradient">
                              Est. {request.estimated_fare.toLocaleString()} RWF
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-3 lg:flex-col">
                        <Button 
                          variant="hero" 
                          className="flex-1 lg:flex-none"
                          onClick={() => handleAcceptRide(request.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Accept
                        </Button>
                        <Button 
                          variant="outline" 
                          className="flex-1 lg:flex-none"
                          onClick={() => handleRejectRide(request.id)}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Decline
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* Map View */}
          {activeTab === "map" && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              {!isOnline ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                    <Map className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">You're Offline</h3>
                  <p className="text-muted-foreground mb-4">Go online to view ride requests on the map</p>
                  <Button variant="hero" onClick={() => setIsOnline(true)}>
                    Go Online
                  </Button>
                </div>
              ) : (
                <div className="h-[500px] lg:h-[600px]">
                  <DriverMap 
                    requests={requests} 
                    onAccept={handleAcceptRide} 
                    onReject={handleRejectRide} 
                  />
                </div>
              )}
              {isOnline && requests.length > 0 && (
                <div className="p-4 border-t border-border bg-secondary/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="text-sm text-muted-foreground">Your location</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        <span className="text-sm text-muted-foreground">Ride requests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-sm text-muted-foreground">Urgent</span>
                      </div>
                    </div>
                    <span className="text-sm font-medium">{requests.length} active request{requests.length !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Recent Trips */}
          {activeTab === "trips" && (
            <motion.div
              key="trips"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="divide-y divide-border">
                {recentTrips.map((trip, index) => (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm text-muted-foreground">{trip.id}</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          trip.type === "Drive my car" 
                            ? "bg-primary/20 text-primary" 
                            : "bg-accent/20 text-accent"
                        }`}>
                          {trip.type}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">{trip.time}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium mb-1">{trip.customer}</div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {trip.pickup} → {trip.dropoff}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gradient">{trip.amount}</div>
                        <div className="flex items-center gap-1 justify-end">
                          {Array.from({ length: trip.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-primary fill-primary" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="p-4 border-t border-border">
                <Button variant="outline" className="w-full">
                  View All Trips
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Earnings */}
          {activeTab === "earnings" && (
            <motion.div
              key="earnings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {/* Earnings Summary */}
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="font-semibold text-lg mb-4">Earnings Summary</h3>
                <div className="space-y-4">
                  {[
                    { label: "Today", value: earningsData.today, trend: "+12%" },
                    { label: "This Week", value: earningsData.thisWeek, trend: "+8%" },
                    { label: "This Month", value: earningsData.thisMonth, trend: "+15%" }
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl">
                      <span className="text-muted-foreground">{item.label}</span>
                      <div className="text-right">
                        <span className="font-bold">{item.value} RWF</span>
                        <span className="text-xs text-accent ml-2">{item.trend}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payout Info */}
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="font-semibold text-lg mb-4">Payout Information</h3>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl mb-4">
                  <div className="text-sm text-muted-foreground mb-1">Pending Payout</div>
                  <div className="text-2xl font-bold text-gradient">{earningsData.pending} RWF</div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Method</span>
                    <span className="font-medium">MTN Mobile Money</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone Number</span>
                    <span className="font-medium">078 *** ** 89</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Next Payout</span>
                    <span className="font-medium text-accent">Tomorrow, 6:00 AM</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Wallet className="w-4 h-4 mr-2" />
                  Request Early Payout
                </Button>
              </div>

              {/* Weekly Chart Placeholder */}
              <div className="md:col-span-2 glass-card p-6 rounded-2xl">
                <h3 className="font-semibold text-lg mb-4">Weekly Performance</h3>
                <div className="flex items-end justify-between h-40 gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                    const heights = [60, 80, 45, 90, 70, 100, 55];
                    return (
                      <div key={day} className="flex-1 flex flex-col items-center gap-2">
                        <div 
                          className="w-full bg-gradient-to-t from-primary to-accent rounded-t-lg transition-all hover:opacity-80"
                          style={{ height: `${heights[i]}%` }}
                        />
                        <span className="text-xs text-muted-foreground">{day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default DriverDashboard;
