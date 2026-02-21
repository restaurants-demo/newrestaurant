import { useState, useEffect } from 'react';
import { supabase } from '@/services/supabase';
import type { User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAdmin: boolean;
}

export function useAuth(restaurantId: string | null): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        if (session?.user && restaurantId) {
          const { data } = await supabase
            .from('users')
            .select('role')
            .eq('id', session.user.id)
            .eq('restaurant_id', restaurantId)
            .single();
          setIsAdmin(data?.role === 'admin');
        } else {
          setIsAdmin(false);
        }
        setIsLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user && restaurantId) {
        supabase
          .from('users')
          .select('role')
          .eq('id', session.user.id)
          .eq('restaurant_id', restaurantId)
          .single()
          .then(({ data }) => setIsAdmin(data?.role === 'admin'));
      }
      setIsLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [restaurantId]);

  return { user, isLoading, isAdmin };
}
