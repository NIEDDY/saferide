import { motion } from "framer-motion";
import { QrCode, Award, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Award,
    title: "Safety Badge",
    description: "Display our safety badge and show customers you care about their wellbeing.",
  },
  {
    icon: QrCode,
    title: "QR System",
    description: "Get a custom QR code or tablet for easy customer bookings.",
  },
  {
    icon: TrendingUp,
    title: "Boost Reputation",
    description: "Partner venues see increased customer loyalty and positive reviews.",
  },
  {
    icon: Shield,
    title: "Reduced Liability",
    description: "Help prevent drink-driving incidents from your establishment.",
  },
];

export function PartnerSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-background to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <QrCode className="w-4 h-4" />
              For Bars & Clubs
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Partner with <span className="text-gradient">SafeRide</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              Join the growing network of responsible establishments in Rwanda. 
              Help your customers get home safely and earn a trusted reputation.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/partner">
              <Button variant="hero" size="lg">
                Become a Partner
              </Button>
            </Link>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-3xl">
              {/* QR Code Display */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold mb-2">Scan to Book</h3>
                <p className="text-sm text-muted-foreground">Available at this venue</p>
              </div>

              <div className="relative mx-auto w-48 h-48 bg-foreground rounded-2xl p-4 mb-6">
                {/* Simulated QR Code */}
                <div className="w-full h-full bg-background rounded-lg grid grid-cols-7 gap-0.5 p-2">
                  {Array.from({ length: 49 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-sm ${
                        Math.random() > 0.5 ? "bg-foreground" : "bg-transparent"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-accent font-semibold mb-6">
                <Shield className="w-5 h-5" />
                SafeRide Partner Venue
              </div>

              {/* Badge Display */}
              <div className="glass-card p-4 rounded-xl flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold">Verified Safe Venue</div>
                  <div className="text-sm text-muted-foreground">This bar partners with SafeRide</div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
