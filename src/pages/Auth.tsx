import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Shield, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { OTPVerification } from '@/components/OTPVerification';
import { PasswordReset } from '@/components/PasswordReset';
import { z } from 'zod';

type AppRole = 'admin' | 'driver' | 'user' | 'partner';
type AuthView = 'login' | 'signup' | 'otp' | 'reset';

const emailSchema = z.string().email('Please enter a valid email address');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');

const roleLabels: Record<AppRole, { label: string; description: string }> = {
  user: { label: 'Customer', description: 'Book rides when you need a driver' },
  driver: { label: 'Driver', description: 'Become a SafeRide driver' },
  partner: { label: 'Bars & Clubs', description: 'Partner with SafeRide' },
  admin: { label: 'Admin', description: 'Platform administration' },
};

export default function Auth() {
  const [view, setView] = useState<AuthView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState<AppRole>('user');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, signIn, signUp, signInWithGoogle, roles } = useAuth();

  useEffect(() => {
    if (user && roles.length > 0) {
      if (roles.includes('admin')) {
        navigate('/admin');
      } else if (roles.includes('driver')) {
        navigate('/driver/dashboard');
      } else if (roles.includes('partner')) {
        navigate('/partner');
      } else {
        navigate('/');
      }
    }
  }, [user, roles, navigate]);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    try {
      emailSchema.parse(email);
    } catch (e) {
      if (e instanceof z.ZodError) {
        newErrors.email = e.errors[0].message;
      }
    }

    try {
      passwordSchema.parse(password);
    } catch (e) {
      if (e instanceof z.ZodError) {
        newErrors.password = e.errors[0].message;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (view === 'signup') {
      // For signup, go to OTP verification first
      setView('otp');
      return;
    }

    // For login, proceed directly
    setIsSubmitting(true);
    try {
      const { error } = await signIn(email, password);
      if (error) {
        toast({
          title: 'Sign in failed',
          description: error.message === 'Invalid login credentials' 
            ? 'Invalid email or password. Please try again.'
            : error.message,
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Welcome back!',
          description: 'You have successfully signed in.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOTPVerified = async () => {
    // OTP verified, now complete registration
    setIsSubmitting(true);
    try {
      const { error } = await signUp(email, password, fullName, selectedRole);
      if (error) {
        toast({
          title: 'Sign up failed',
          description: error.message.includes('already registered')
            ? 'This email is already registered. Please sign in instead.'
            : error.message,
          variant: 'destructive',
        });
        setView('signup');
      } else {
        toast({
          title: 'Account created!',
          description: 'Welcome to SafeRide. You are now signed in.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderForm = () => {
    if (view === 'otp') {
      return (
        <OTPVerification
          email={email}
          purpose="registration"
          fullName={fullName}
          onVerified={handleOTPVerified}
          onBack={() => setView('signup')}
        />
      );
    }

    if (view === 'reset') {
      return <PasswordReset onBack={() => setView('login')} />;
    }

    const isLogin = view === 'login';

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to home
        </Button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground">
            {isLogin ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-muted-foreground mt-2">
            {isLogin
              ? 'Sign in to access your account'
              : 'Join SafeRide today'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>I want to register as</Label>
                <div className="grid grid-cols-2 gap-3">
                  {(['user', 'driver', 'partner'] as AppRole[]).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedRole === role
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span className="font-medium text-foreground block">
                        {roleLabels[role].label}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {roleLabels[role].description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`pl-10 ${errors.email ? 'border-destructive' : ''}`}
                required
              />
            </div>
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password">Password</Label>
              {isLogin && (
                <button
                  type="button"
                  onClick={() => setView('reset')}
                  className="text-sm text-primary hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`pl-10 ${errors.password ? 'border-destructive' : ''}`}
                required
              />
            </div>
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password}</p>
            )}
          </div>

          <Button type="submit" className="w-full h-12" disabled={isSubmitting}>
            {isSubmitting
              ? 'Please wait...'
              : isLogin
              ? 'Sign In'
              : 'Continue'}
          </Button>

          {isLogin && (
            <>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 gap-3 font-medium"
                onClick={async () => {
                  const { error } = await signInWithGoogle();
                  if (error) {
                    toast({
                      title: 'Google sign in failed',
                      description: error.message,
                      variant: 'destructive',
                    });
                  }
                }}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </Button>
            </>
          )}
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => {
              setView(isLogin ? 'signup' : 'login');
              setErrors({});
            }}
            className="text-primary hover:underline"
          >
            {isLogin
              ? "Don't have an account? Sign up"
              : 'Already have an account? Sign in'}
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent/30" />
        <div className="relative z-10 flex flex-col justify-center p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-accent rounded-xl p-3">
                <Car className="h-8 w-8 text-accent-foreground" />
              </div>
              <span className="text-3xl font-bold text-primary-foreground">SafeRide</span>
            </div>
            <h1 className="text-4xl font-bold text-primary-foreground mb-4">
              Get Home Safely
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-md">
              Connect with professional drivers when you need them most. Whether you've had a drink or just need a ride, SafeRide has you covered.
            </p>
            <div className="mt-12 flex items-center gap-4">
              <Shield className="h-6 w-6 text-accent" />
              <span className="text-primary-foreground/80">Verified drivers you can trust</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          {renderForm()}
        </AnimatePresence>
      </div>
    </div>
  );
}
