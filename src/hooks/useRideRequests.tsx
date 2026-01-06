import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

export interface RideRequest {
  id: string;
  customer_id: string;
  driver_id: string | null;
  customer_name: string;
  pickup_location: string;
  dropoff_location: string;
  distance_km: number | null;
  estimated_fare: number | null;
  ride_type: 'drive_my_car' | 'pickup';
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';
  urgency: 'normal' | 'high';
  created_at: string;
  updated_at: string;
}

export function useRideRequests() {
  const [requests, setRequests] = useState<RideRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  // Fetch initial pending requests
  const fetchRequests = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('ride_requests')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching ride requests:', error);
      toast({
        title: 'Error',
        description: 'Failed to load ride requests',
        variant: 'destructive',
      });
    } else {
      setRequests(data as RideRequest[]);
    }
    setLoading(false);
  };

  // Accept a ride request
  const acceptRequest = async (requestId: string) => {
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('ride_requests')
      .update({ 
        status: 'accepted', 
        driver_id: user.id 
      })
      .eq('id', requestId)
      .eq('status', 'pending');

    if (error) {
      console.error('Error accepting ride:', error);
      toast({
        title: 'Error',
        description: 'Failed to accept ride. It may have been taken by another driver.',
        variant: 'destructive',
      });
      return { error };
    }

    toast({
      title: 'Ride Accepted!',
      description: 'You have accepted the ride request.',
    });

    // Remove from local state
    setRequests(prev => prev.filter(r => r.id !== requestId));
    return { error: null };
  };

  // Reject a ride request (just hide it for this driver)
  const rejectRequest = async (requestId: string) => {
    // For now, just remove from local view
    setRequests(prev => prev.filter(r => r.id !== requestId));
    toast({
      title: 'Ride Declined',
      description: 'You have declined this ride request.',
    });
  };

  useEffect(() => {
    if (!user) return;

    fetchRequests();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('ride-requests-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'ride_requests',
          filter: 'status=eq.pending',
        },
        (payload) => {
          console.log('New ride request:', payload);
          const newRequest = payload.new as RideRequest;
          
          setRequests(prev => {
            // Avoid duplicates
            if (prev.some(r => r.id === newRequest.id)) return prev;
            return [newRequest, ...prev];
          });

          // Show notification toast
          toast({
            title: '🚗 New Ride Request!',
            description: `${newRequest.customer_name} needs a ride from ${newRequest.pickup_location}`,
          });

          // Play notification sound (if available)
          try {
            const audio = new Audio('/notification.mp3');
            audio.volume = 0.5;
            audio.play().catch(() => {});
          } catch (e) {
            // Ignore audio errors
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'ride_requests',
        },
        (payload) => {
          console.log('Ride request updated:', payload);
          const updatedRequest = payload.new as RideRequest;
          
          // Remove from pending if no longer pending
          if (updatedRequest.status !== 'pending') {
            setRequests(prev => prev.filter(r => r.id !== updatedRequest.id));
          }
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  return {
    requests,
    loading,
    acceptRequest,
    rejectRequest,
    refetch: fetchRequests,
  };
}
