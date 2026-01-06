import { motion } from "framer-motion";
import { Shield, Star, CreditCard, Phone, MapPin, Clock, QrCode, Users } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Drivers",
    description: "Every driver is background-checked and trained for your safety.",
    color: "accent",
  },
  {
    icon: Star,
    title: "Rating System",
    description: "Rate your experience. We maintain high standards across all rides.",
    color: "primary",
  },
  {
    icon: CreditCard,
    title: "Mobile Money",
    description: "Pay easily with MTN MoMo or Airtel Money. Cash also accepted.",
    color: "accent",
  },
  {
    icon: Phone,
    title: "USSD Booking",
    description: "No internet? No problem. Dial *789# to book via USSD.",
    color: "primary",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    description: "Track your driver in real-time. Share your trip with loved ones.",
    color: "accent",
  },
  {
    icon: Clock,
    title: "24/7 Available",
    description: "We're here whenever you need us. Day or night, rain or shine.",
    color: "primary",
  },
  {
    icon: QrCode,
    title: "Bar Integration",
    description: "Scan QR codes at partner bars for instant booking assistance.",
    color: "accent",
  },
  {
    icon: Users,
    title: "SOS Button",
    description: "Emergency button connects you to help instantly if needed.",
    color: "primary",
  },
];

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Safety <span className="text-gradient">Features</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built with your safety in mind. Every feature designed to protect you.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className="glass-card p-6 rounded-2xl h-full hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    feature.color === "accent"
                      ? "bg-accent/20 text-accent"
                      : "bg-primary/20 text-primary"
                  }`}
                >
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
