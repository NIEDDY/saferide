import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface OTPVerificationProps {
  email: string;
  purpose: 'registration' | 'password_reset';
  fullName?: string;
  onVerified: () => void;
  onBack: () => void;
}

export function OTPVerification({ email, purpose, fullName, onVerified, onBack }: OTPVerificationProps) {
  const [otp, setOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    // Send OTP on mount
    sendOTP();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const sendOTP = async () => {
    setIsResending(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-otp/send', {
        body: { email, purpose, fullName },
      });

      if (error) throw error;

      toast({
        title: 'Code sent!',
        description: `We've sent a verification code to ${email}`,
      });
      setCountdown(60);
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      toast({
        title: 'Failed to send code',
        description: error.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setIsResending(false);
    }
  };

  const verifyOTP = async () => {
    if (otp.length !== 6) {
      toast({
        title: 'Invalid code',
        description: 'Please enter the 6-digit code',
        variant: 'destructive',
      });
      return;
    }

    setIsVerifying(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-otp/verify', {
        body: { email, otp, purpose },
      });

      if (error) throw error;

      if (data.success) {
        toast({
          title: 'Verified!',
          description: 'Your email has been verified successfully',
        });
        onVerified();
      } else {
        toast({
          title: 'Invalid code',
          description: data.message || 'Please check the code and try again',
          variant: 'destructive',
        });
        setOtp('');
      }
    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      toast({
        title: 'Verification failed',
        description: error.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full max-w-md"
    >
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">
          Verify your email
        </h2>
        <p className="text-muted-foreground mt-2">
          We've sent a 6-digit code to
        </p>
        <p className="text-foreground font-medium">{email}</p>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center">
          <InputOTP
            value={otp}
            onChange={setOtp}
            maxLength={6}
            onComplete={verifyOTP}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button
          onClick={verifyOTP}
          className="w-full"
          disabled={isVerifying || otp.length !== 6}
        >
          {isVerifying ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            'Verify Code'
          )}
        </Button>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Didn't receive the code?
          </p>
          <Button
            variant="link"
            onClick={sendOTP}
            disabled={isResending || countdown > 0}
            className="text-primary"
          >
            {isResending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : countdown > 0 ? (
              `Resend in ${countdown}s`
            ) : (
              'Resend code'
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
