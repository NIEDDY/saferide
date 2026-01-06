import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Car, Users, Building, TrendingUp, Clock, Shield, 
  BarChart3, MapPin, DollarSign, CheckCircle, XCircle,
  ChevronDown, Search, Bell, Menu, LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
const stats = [
  { label: "Active Rides", value: "47", icon: Car, trend: "+12%", color: "primary" },
  { label: "Verified Drivers", value: "523", icon: Shield, trend: "+8%", color: "accent" },
  { label: "Partner Venues", value: "89", icon: Building, trend: "+15%", color: "primary" },
  { label: "Today's Revenue", value: "2.4M", icon: DollarSign, trend: "+22%", color: "accent" },
];

const recentRides = [
  { 
    id: "SR-4521", 
    customer: "Emmanuel K.", 
    driver: "Jean-Marie N.",
    pickup: "Club Q, Nyamirambo",
    dropoff: "Kibagabaga",
    status: "completed",
    amount: "4,500 RWF",
    time: "2 min ago"
  },
  { 
    id: "SR-4520", 
    customer: "Grace M.", 
    driver: "Patrick U.",
    pickup: "Sundowner Bar",
    dropoff: "Remera",
    status: "in_progress",
    amount: "3,200 RWF",
    time: "5 min ago"
  },
  { 
    id: "SR-4519", 
    customer: "David N.", 
    driver: "Claude H.",
    pickup: "Platinum Club",
    dropoff: "Gacuriro",
    status: "completed",
    amount: "5,800 RWF",
    time: "12 min ago"
  },
  { 
    id: "SR-4518", 
    customer: "Alice U.", 
    driver: "Eric M.",
    pickup: "Meze Fresh",
    dropoff: "Kicukiro",
    status: "cancelled",
    amount: "0 RWF",
    time: "18 min ago"
  },
];

const pendingDrivers = [
  { name: "Robert Mugabo", license: "RW-234521", submitted: "2 hours ago" },
  { name: "Diane Uwera", license: "RW-567892", submitted: "5 hours ago" },
  { name: "Peter Habimana", license: "RW-891234", submitted: "1 day ago" },
];

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-20"} bg-card border-r border-border transition-all duration-300 flex flex-col`}>
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Car className="w-5 h-5 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <div>
                <span className="font-bold text-gradient">SafeRide</span>
                <span className="text-xs text-muted-foreground block">Admin</span>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: BarChart3, label: "Dashboard", active: true },
            { icon: Car, label: "Rides" },
            { icon: Users, label: "Drivers" },
            { icon: Building, label: "Partners" },
            { icon: DollarSign, label: "Payments" },
            { icon: Shield, label: "Safety" },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                item.active 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search rides, drivers, venues..."
                  className="pl-10 pr-4 py-2 bg-secondary rounded-xl border-none outline-none w-80 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-destructive" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-primary-foreground">
                  {user?.email?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div className="hidden sm:block">
                  <div className="font-medium">{user?.email?.split('@')[0] || 'Admin'}</div>
                  <div className="text-xs text-muted-foreground">Admin</div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-destructive hover:text-destructive">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  }`}>
                    <stat.icon className={`w-6 h-6 ${
                      stat.color === "primary" ? "text-primary" : "text-accent"
                    }`} />
                  </div>
                  <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">
                    {stat.trend}
                  </span>
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Rides */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <h2 className="font-semibold text-lg">Recent Rides</h2>
                  <Button variant="ghost" size="sm">View All</Button>
                </div>
                <div className="divide-y divide-border">
                  {recentRides.map((ride) => (
                    <div key={ride.id} className="p-4 hover:bg-secondary/30 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm text-muted-foreground">{ride.id}</span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            ride.status === "completed" 
                              ? "bg-accent/20 text-accent" 
                              : ride.status === "in_progress"
                              ? "bg-primary/20 text-primary"
                              : "bg-destructive/20 text-destructive"
                          }`}>
                            {ride.status === "completed" && <CheckCircle className="w-3 h-3" />}
                            {ride.status === "in_progress" && <Clock className="w-3 h-3" />}
                            {ride.status === "cancelled" && <XCircle className="w-3 h-3" />}
                            {ride.status.replace("_", " ")}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">{ride.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="text-sm mb-1">
                            <span className="font-medium">{ride.customer}</span>
                            <span className="text-muted-foreground"> → </span>
                            <span className="text-muted-foreground">{ride.driver}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            {ride.pickup} → {ride.dropoff}
                          </div>
                        </div>
                        <span className="font-semibold text-gradient">{ride.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pending Verifications */}
            <div>
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="font-semibold text-lg">Pending Verifications</h2>
                  <p className="text-sm text-muted-foreground">Drivers awaiting approval</p>
                </div>
                <div className="divide-y divide-border">
                  {pendingDrivers.map((driver, index) => (
                    <div key={index} className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold">
                          {driver.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{driver.name}</div>
                          <div className="text-xs text-muted-foreground">{driver.license}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{driver.submitted}</span>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            Reject
                          </Button>
                          <Button variant="accent" size="sm">
                            Approve
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-border">
                  <Button variant="outline" className="w-full">
                    View All Pending ({pendingDrivers.length + 12})
                  </Button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="glass-card rounded-2xl p-6 mt-6">
                <h3 className="font-semibold mb-4">Today's Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Rides</span>
                    <span className="font-bold">342</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Completion Rate</span>
                    <span className="text-accent font-medium">94.7%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
