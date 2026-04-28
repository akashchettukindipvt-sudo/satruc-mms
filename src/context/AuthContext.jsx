import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        mapSupaUser(session.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        mapSupaUser(session.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const mapSupaUser = (suUser) => {
    // Attempt to map role from metadata if present, else determine by email or fallback
    let role = suUser.user_metadata?.role || 'Department User';
    let name = suUser.user_metadata?.name || suUser.email.split('@')[0];
    
    if (!suUser.user_metadata?.role) {
       if (suUser.email === 'akashchettukindipvt@gmail.com') role = 'Admin';
    }

    setUser({
      id: suUser.id,
      email: suUser.email,
      name,
      role,
      user_metadata: suUser.user_metadata || {}
    });
  }

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
  };

  const refreshUser = async () => {
    const { data: { user: suUser } } = await supabase.auth.getUser();
    if (suUser) {
      mapSupaUser(suUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshUser, isAuthenticated: !!user, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
