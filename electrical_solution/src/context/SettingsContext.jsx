import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEFAULT_SETTINGS } from '../lib/constants';

const SettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  loading: false,
  updateSettings: async () => {},
  reloadSettings: async () => {}
});

const migrateLegacySettings = (settings) => {
  const updated = { ...DEFAULT_SETTINGS, ...settings };
  const oldPhone = '+237 670 00 00 00';
  const oldWhatsapp = '237670000000';
  const oldEmail = 'contact@electricalsolutions-cm.com';
  const oldAddress = 'Boulevard de la Liberté, Akwa, Douala, Cameroun';

  if (updated.phone === oldPhone) updated.phone = DEFAULT_SETTINGS.phone;
  if (updated.emergency_phone === oldPhone) updated.emergency_phone = DEFAULT_SETTINGS.emergency_phone;
  if (updated.whatsapp === oldPhone) updated.whatsapp = DEFAULT_SETTINGS.whatsapp;
  if (updated.whatsapp_raw === oldWhatsapp) updated.whatsapp_raw = DEFAULT_SETTINGS.whatsapp_raw;
  if (updated.email === oldEmail) updated.email = DEFAULT_SETTINGS.email;
  if (updated.address === oldAddress) updated.address = DEFAULT_SETTINGS.address;
  if (updated.facebook_url === 'https://facebook.com/electricalsolutionscm') updated.facebook_url = '';
  if (updated.linkedin_url === 'https://linkedin.com/company/electrical-solutions-cm') updated.linkedin_url = '';

  return updated;
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const cached = localStorage.getItem('es_settings');
    return cached ? migrateLegacySettings(JSON.parse(cached)) : DEFAULT_SETTINGS;
  });
  const [loading, setLoading] = useState(false);

  const fetchSettings = async () => {
    if (!isSupabaseConfigured()) {
      return;
    }
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        const merged = migrateLegacySettings(data);
        setSettings(merged);
        localStorage.setItem('es_settings', JSON.stringify(merged));
      }
    } catch (err) {
      console.warn('Settings load note:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const updateSettings = async (newValues) => {
    const updated = { ...settings, ...newValues };
    setSettings(updated);
    localStorage.setItem('es_settings', JSON.stringify(updated));

    if (isSupabaseConfigured()) {
      const { error } = await supabase
        .from('settings')
        .upsert({ id: 1, ...updated, updated_at: new Date().toISOString() });
      if (error) throw error;
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, loading, updateSettings, reloadSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
