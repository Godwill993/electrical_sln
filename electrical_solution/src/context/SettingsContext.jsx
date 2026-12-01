import { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEFAULT_SETTINGS } from '../lib/constants';

const SettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  loading: false,
  error: '',
  updateSettings: async () => {},
  reloadSettings: async () => {}
});

const readCachedSettings = () => {
  try {
    const cached = localStorage.getItem('es_settings');
    return cached ? migrateLegacySettings(JSON.parse(cached)) : DEFAULT_SETTINGS;
  } catch (error) {
    console.warn('Cached settings could not be read:', error);
    return DEFAULT_SETTINGS;
  }
};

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
  const [settings, setSettings] = useState(readCachedSettings);
  const [loading, setLoading] = useState(() => Boolean(isSupabaseConfigured()));
  const [errorMessage, setErrorMessage] = useState('');

  const fetchSettings = async () => {
    if (!isSupabaseConfigured()) {
      return;
    }
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      setErrorMessage('');
      if (data) {
        const merged = migrateLegacySettings(data);
        setSettings(merged);
        try {
          localStorage.setItem('es_settings', JSON.stringify(merged));
        } catch (storageError) {
          console.warn('Settings loaded but could not be cached locally:', storageError);
        }
      }
    } catch (err) {
      console.error('Settings load failed:', err);
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const updateSettings = async (newValues) => {
    const updated = { ...settings, ...newValues };

    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Settings were not saved.');
    }

    const { error } = await supabase
      .from('settings')
      .upsert({ id: 1, ...updated, updated_at: new Date().toISOString() });
    if (error) throw error;

    setSettings(updated);
    setErrorMessage('');
    try {
      localStorage.setItem('es_settings', JSON.stringify(updated));
    } catch (storageError) {
      console.warn('Settings saved but could not be cached locally:', storageError);
    }
  };

  const reloadSettings = async () => {
    setLoading(true);
    await fetchSettings();
  };

  return (
    <SettingsContext.Provider value={{ settings, loading, error: errorMessage, updateSettings, reloadSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
