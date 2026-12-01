import { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext({
  user: null,
  profile: null,
  role: 'guest',
  loading: true,
  login: async () => {},
  logout: async () => {}
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(isSupabaseConfigured()));

  const fetchProfile = async (userId) => {
    if (!isSupabaseConfigured()) return null;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) throw error;
    return data;
  };

  useEffect(() => {
    localStorage.removeItem('es_admin_demo_user');

    if (!isSupabaseConfigured()) {
      return;
    }

    const acceptOwnerSession = async (sessionUser) => {
      let ownerProfile;
      try {
        ownerProfile = await fetchProfile(sessionUser.id);
      } catch (error) {
        setUser(null);
        setProfile(null);
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) console.error('Could not clear an unverified session:', signOutError.message);
        throw error;
      }

      if (ownerProfile?.role !== 'owner') {
        setUser(null);
        setProfile(null);
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        return;
      }

      setUser(sessionUser);
      setProfile(ownerProfile);
    };

    supabase.auth.getSession().then(async ({ data: { session }, error }) => {
      if (error) {
        console.error('Session check failed:', error.message);
      } else if (session?.user) {
        await acceptOwnerSession(session.user);
      }
      setLoading(false);
    }).catch((err) => {
      console.error('Session check failed:', err);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setLoading(true);
        setTimeout(() => {
          acceptOwnerSession(session.user)
            .catch((err) => {
              console.error('Owner session validation failed:', err);
              setUser(null);
              setProfile(null);
            })
            .finally(() => setLoading(false));
        }, 0);
      } else {
        setUser(null);
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email, password) => {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Owner login is unavailable.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (data.user) {
      let p;
      try {
        p = await fetchProfile(data.user.id);
      } catch (profileError) {
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) console.error('Could not clear an unverified login:', signOutError.message);
        throw profileError;
      }
      if (p?.role !== 'owner') {
        setUser(null);
        setProfile(null);
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) throw signOutError;
        throw new Error('Accès refusé : seul le compte propriétaire peut se connecter.');
      }
      setUser(data.user);
      setProfile(p);
    }
    return data;
  };

  const logout = async () => {
    localStorage.removeItem('es_admin_demo_user');
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role: profile?.role || 'guest',
        loading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
