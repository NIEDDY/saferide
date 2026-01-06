import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6"
            >
              <Shield className="w-4 h-4" />
              Trusted by 10,000+ Rwandans
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <span className="text-foreground">Get Home</span>
              <br />
              <span className="text-gradient">Safe Tonight</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
              Had a great night out? Let our verified <strong className="text-foreground">Abasare</strong> drivers take you home safely. 
              Available at bars, clubs, or anywhere in Kigali.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link to="/book">
                <Button variant="hero" size="xl" className="w-full sm:w-auto group">
                  Book a Driver Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/driver">
                <Button variant="outline-light" size="xl" className="w-full sm:w-auto">
                  Become a Driver
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              {[
                { value: "5min", label: "Avg. Pickup" },
                { value: "99.8%", label: "Safe Arrivals" },
                { value: "24/7", label: "Available" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[3rem] blur-3xl" />
              
              {/* Phone Frame */}
              <div className="relative glass-card p-3 rounded-[2.5rem] max-w-sm mx-auto">
                <div className="bg-background rounded-[2rem] overflow-hidden">
                  {/* Phone Screen Content */}
                  <div className="p-6">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-sm font-medium">9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-4 rounded-full bg-primary/20" />
                        <div className="w-4 h-4 rounded-full bg-primary/20" />
                        <div className="w-4 h-4 rounded-full bg-primary/20" />
                      </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="relative h-48 bg-secondary rounded-2xl mb-6 overflow-hidden">
                      <div className="absolute inset-0 bg-dots opacity-50" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-full bg-primary/20 animate-ping absolute inset-0" />
                          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center relative">
                            <MapPin className="w-6 h-6 text-primary-foreground" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Driver Card */}
                    <div className="glass-card p-4 mb-4">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold text-primary-foreground">
                          JM
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">Jean-Marie</div>
                          <div className="text-sm text-muted-foreground">⭐ 4.9 · 2,340 rides</div>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
                          <Shield className="w-3 h-3" />
                          Verified
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        Arriving in 3 min · Toyota Corolla
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button variant="hero" className="w-full">
                      Track Driver
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 glass-card p-4 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">100% Safe</div>
                    <div className="text-xs text-muted-foreground">Verified Drivers</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-8 glass-card p-4 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">5 min</div>
                    <div className="text-xs text-muted-foreground">Avg. Wait Time</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
