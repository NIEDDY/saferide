import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, Shield, Clock, Star, Car, Upload, CheckCircle, 
  ArrowRight, Phone, Mail, User, FileText 
} from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Earn Good Money",
    description: "Flexible hours, competitive pay. Keep 85% of every ride.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Work in a safe environment with verified customers and SOS support.",
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Work when you want. Perfect for evenings and weekends.",
  },
  {
    icon: Star,
    title: "Build Reputation",
    description: "Earn ratings and become a top-rated Abasare driver.",
  },
];

const requirements = [
  "Valid Rwandan driving license (minimum 2 years)",
  "Clean driving record",
  "Smartphone with data plan",
  "Age 21 or older",
  "Professional driving training certificate",
  "Pass background verification",
];

const DriverSignup = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-6">
              <Car className="w-4 h-4" />
              Join 500+ Verified Drivers
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Become an <span className="text-gradient">Abasare</span> Driver
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Help Rwandans get home safely and earn a great income. 
              Join our network of trusted professional drivers.
            </p>
          </motion.div>

          {/* Benefits */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Requirements */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-6">Requirements</h2>
              <div className="glass-card p-6 rounded-2xl mb-8">
                <ul className="space-y-4">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Earnings Preview */}
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="font-semibold mb-4">Potential Earnings</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <span className="text-muted-foreground">Per Trip (Average)</span>
                    <span className="font-bold text-gradient">5,000 RWF</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <span className="text-muted-foreground">Weekend Night (8 hrs)</span>
                    <span className="font-bold text-gradient">45,000 RWF</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Monthly Potential</span>
                    <span className="font-bold text-gradient text-xl">400,000+ RWF</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Application Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="glass-card p-8 rounded-3xl">
                <h2 className="text-2xl font-bold mb-6">Apply Now</h2>

                {/* Progress Steps */}
                <div className="flex items-center gap-2 mb-8">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex-1">
                      <div
                        className={`h-2 rounded-full transition-colors ${
                          s <= step ? "bg-primary" : "bg-secondary"
                        }`}
                      />
                      <span className="text-xs text-muted-foreground mt-1 block">
                        {s === 1 ? "Personal Info" : s === 2 ? "Documents" : "Verification"}
                      </span>
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Full Name</label>
                      <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Jean-Baptiste Uwimana"
                          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Phone Number</label>
                      <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                        <Phone className="w-5 h-5 text-muted-foreground" />
                        <input
                          type="tel"
                          placeholder="+250 7XX XXX XXX"
                          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                      <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                        <input
                          type="email"
                          placeholder="your@email.com"
                          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">License Number</label>
                      <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="RW-XXXXXX"
                          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    {["Driver's License", "National ID", "Training Certificate", "Profile Photo"].map((doc) => (
                      <div key={doc} className="glass-card p-4 rounded-xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                              <FileText className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <span>{doc}</span>
                          </div>
                          <Button variant="outline" size="sm">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Application Submitted!</h3>
                    <p className="text-muted-foreground mb-6">
                      We'll review your documents and contact you within 48 hours.
                    </p>
                  </div>
                )}

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full mt-6 group"
                  onClick={() => setStep(Math.min(3, step + 1))}
                >
                  {step < 3 ? "Continue" : "Back to Home"}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                {step > 1 && step < 3 && (
                  <Button
                    variant="ghost"
                    className="w-full mt-2"
                    onClick={() => setStep(step - 1)}
                  >
                    Go Back
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DriverSignup;
