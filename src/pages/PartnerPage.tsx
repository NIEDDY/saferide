import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  QrCode, Award, TrendingUp, Shield, CheckCircle, 
  ArrowRight, Building, Phone, Mail, MapPin 
} from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Safety Badge",
    description: "Display our trusted safety badge showing you care about customer wellbeing.",
    highlight: true,
  },
  {
    icon: QrCode,
    title: "QR Booking System",
    description: "Get a custom QR code or tablet for seamless customer bookings at your venue.",
    highlight: false,
  },
  {
    icon: TrendingUp,
    title: "Increased Loyalty",
    description: "Customers return to venues that prioritize their safety. Build trust and reputation.",
    highlight: false,
  },
  {
    icon: Shield,
    title: "Reduced Liability",
    description: "Actively prevent drink-driving incidents. Show social responsibility.",
    highlight: true,
  },
];

const howItWorks = [
  "Sign up as a partner venue",
  "Receive your custom QR code and/or tablet",
  "Display SafeRide materials at your bar",
  "Customers scan and book rides directly",
  "You earn a trusted reputation",
];

const PartnerPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Building className="w-4 h-4" />
              For Bars & Clubs
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Partner with <span className="text-gradient">SafeRide</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join Kigali's growing network of responsible establishments. 
              Help your customers get home safely and build a trusted reputation.
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-6 mb-20">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card p-8 rounded-3xl ${
                  benefit.highlight ? "border-primary/50" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    benefit.highlight 
                      ? "bg-gradient-to-br from-primary to-accent" 
                      : "bg-primary/10"
                  }`}>
                    <benefit.icon className={`w-7 h-7 ${
                      benefit.highlight ? "text-primary-foreground" : "text-primary"
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* How It Works */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold mb-8">How It Works</h2>
              <div className="space-y-4">
                {howItWorks.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-lg">{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* QR Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="glass-card p-8 rounded-3xl text-center">
                <h3 className="text-xl font-semibold mb-2">Your Custom QR Code</h3>
                <p className="text-sm text-muted-foreground mb-6">Example: Club Platinum, Kimihurura</p>

                <div className="relative mx-auto w-56 h-56 bg-foreground rounded-2xl p-4 mb-6">
                  <div className="w-full h-full bg-background rounded-lg grid grid-cols-9 gap-0.5 p-3">
                    {Array.from({ length: 81 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${
                          Math.random() > 0.5 ? "bg-foreground" : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent font-semibold mb-6">
                  <Shield className="w-5 h-5" />
                  SafeRide Partner Venue
                </div>

                <p className="text-sm text-muted-foreground">
                  Customers scan → Book a ride → Get home safe
                </p>
              </div>
            </motion.div>
          </div>

          {/* Application Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass-card p-8 rounded-3xl">
              <h2 className="text-2xl font-bold mb-6 text-center">Become a Partner</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Venue Name</label>
                  <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                    <Building className="w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Club Platinum"
                      className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Contact Person</label>
                    <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Phone</label>
                    <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                      <Phone className="w-5 h-5 text-muted-foreground" />
                      <input
                        type="tel"
                        placeholder="+250 7XX XXX XXX"
                        className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                  <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="contact@clubplatinum.rw"
                      className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Location</label>
                  <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Kimihurura, Kigali"
                      className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <Button variant="hero" size="lg" className="w-full mt-4 group">
                  Submit Application
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Free to join
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Setup in 24 hours
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PartnerPage;
