-- Create ride_requests table
CREATE TABLE public.ride_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  driver_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  pickup_location TEXT NOT NULL,
  dropoff_location TEXT NOT NULL,
  distance_km DECIMAL(5,2),
  estimated_fare INTEGER,
  ride_type TEXT NOT NULL CHECK (ride_type IN ('drive_my_car', 'pickup')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'completed', 'cancelled')),
  urgency TEXT DEFAULT 'normal' CHECK (urgency IN ('normal', 'high')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.ride_requests ENABLE ROW LEVEL SECURITY;

-- Customers can create their own ride requests
CREATE POLICY "Customers can create ride requests"
ON public.ride_requests FOR INSERT
WITH CHECK (auth.uid() = customer_id);

-- Customers can view their own requests
CREATE POLICY "Customers can view their requests"
ON public.ride_requests FOR SELECT
USING (auth.uid() = customer_id);

-- Drivers can view pending requests
CREATE POLICY "Drivers can view pending requests"
ON public.ride_requests FOR SELECT
USING (
  status = 'pending' AND public.has_role(auth.uid(), 'driver')
);

-- Drivers can view requests assigned to them
CREATE POLICY "Drivers can view their assigned requests"
ON public.ride_requests FOR SELECT
USING (auth.uid() = driver_id);

-- Drivers can update pending requests (accept/reject)
CREATE POLICY "Drivers can accept pending requests"
ON public.ride_requests FOR UPDATE
USING (
  status = 'pending' AND public.has_role(auth.uid(), 'driver')
);

-- Drivers can update their assigned requests
CREATE POLICY "Drivers can update assigned requests"
ON public.ride_requests FOR UPDATE
USING (auth.uid() = driver_id);

-- Enable realtime
ALTER TABLE public.ride_requests REPLICA IDENTITY FULL;

-- Trigger for updated_at
CREATE TRIGGER update_ride_requests_updated_at
  BEFORE UPDATE ON public.ride_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();