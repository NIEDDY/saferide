import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OTPRequest {
  email: string;
  purpose: "registration" | "password_reset";
  fullName?: string;
}

interface VerifyOTPRequest {
  email: string;
  otp: string;
  purpose: "registration" | "password_reset";
}

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const url = new URL(req.url);
    const action = url.pathname.split("/").pop();

    if (action === "send") {
      const { email, purpose, fullName }: OTPRequest = await req.json();
      
      console.log(`Sending OTP to ${email} for ${purpose}`);

      // Generate 6-digit OTP
      const otp = generateOTP();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Delete any existing OTPs for this email/purpose
      await supabaseAdmin
        .from("otp_verifications")
        .delete()
        .eq("email", email)
        .eq("purpose", purpose);

      // Store OTP in database
      const { error: insertError } = await supabaseAdmin
        .from("otp_verifications")
        .insert({
          email,
          otp_code: otp,
          purpose,
          expires_at: expiresAt.toISOString(),
        });

      if (insertError) {
        console.error("Error storing OTP:", insertError);
        throw new Error("Failed to generate OTP");
      }

      // Send email via Resend
      const subject = purpose === "registration" 
        ? "Verify your SafeRide account" 
        : "Reset your SafeRide password";
      
      const greeting = fullName ? `Hi ${fullName},` : "Hi,";
      const actionText = purpose === "registration"
        ? "complete your registration"
        : "reset your password";

      const { error: emailError } = await resend.emails.send({
        from: "SafeRide <onboarding@resend.dev>",
        to: [email],
        subject,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f4f4f4; padding: 20px;">
            <div style="max-width: 480px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #1a1a1a; margin: 0; font-size: 24px;">🚗 SafeRide</h1>
              </div>
              <p style="color: #333; font-size: 16px; line-height: 1.5;">${greeting}</p>
              <p style="color: #333; font-size: 16px; line-height: 1.5;">Use the following code to ${actionText}:</p>
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; padding: 24px; text-align: center; margin: 24px 0;">
                <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: white;">${otp}</span>
              </div>
              <p style="color: #666; font-size: 14px; text-align: center;">This code expires in 10 minutes.</p>
              <p style="color: #999; font-size: 12px; margin-top: 30px; text-align: center;">If you didn't request this, you can safely ignore this email.</p>
            </div>
          </body>
          </html>
        `,
      });

      if (emailError) {
        console.error("Error sending email:", emailError);
        throw new Error("Failed to send verification email");
      }

      console.log(`OTP sent successfully to ${email}`);

      return new Response(
        JSON.stringify({ success: true, message: "OTP sent successfully" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (action === "verify") {
      const { email, otp, purpose }: VerifyOTPRequest = await req.json();
      
      console.log(`Verifying OTP for ${email}`);

      // Find valid OTP
      const { data: otpRecord, error: fetchError } = await supabaseAdmin
        .from("otp_verifications")
        .select("*")
        .eq("email", email)
        .eq("purpose", purpose)
        .eq("otp_code", otp)
        .eq("verified", false)
        .gt("expires_at", new Date().toISOString())
        .maybeSingle();

      if (fetchError) {
        console.error("Error fetching OTP:", fetchError);
        throw new Error("Verification failed");
      }

      if (!otpRecord) {
        console.log("Invalid or expired OTP");
        return new Response(
          JSON.stringify({ success: false, message: "Invalid or expired code" }),
          { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }

      // Mark as verified
      await supabaseAdmin
        .from("otp_verifications")
        .update({ verified: true })
        .eq("id", otpRecord.id);

      console.log(`OTP verified successfully for ${email}`);

      return new Response(
        JSON.stringify({ success: true, message: "Verification successful" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Invalid action" }),
      { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );

  } catch (error: any) {
    console.error("Error in send-otp function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
