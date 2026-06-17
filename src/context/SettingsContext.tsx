import React, { createContext, useContext, useState, useEffect } from 'react';

interface Integration {
  connected: boolean;
  enabled: boolean;
  name: string;
}

interface Settings {
  location: string;
  radioUrl: string;
  homeAssistantUrl: string;
  homeAssistantToken: string;
  tuyaClientId: string;
  tuyaClientSecret: string;
  tuyaRegion: string;
  integrations: {
    tuya: Integration;
    icsee: Integration;
  };
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
  toggleIntegration: (id: keyof Settings['integrations']) => void;
  connectIntegration: (id: keyof Settings['integrations']) => void;
}

const defaultSettings: Settings = {
  location: 'Amsterdam',
  radioUrl: 'https://stream.100p.nl/100p.mp3',
  homeAssistantUrl: '',
  homeAssistantToken: '',
  tuyaClientId: '',
  tuyaClientSecret: '',
  tuyaRegion: 'EU',
  integrations: {
    tuya: { connected: false, enabled: true, name: 'Tuya/SmartLife' },
    icsee: { connected: false, enabled: true, name: 'iCSee Camera' },
  },
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('userSettings');
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      ...defaultSettings,
      ...parsed,
      integrations: {
        ...defaultSettings.integrations,
        ...(parsed.integrations || {}),
      },
    };
  });

  useEffect(() => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const toggleIntegration = (id: keyof Settings['integrations']) => {
    setSettings((prev) => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        [id]: { ...prev.integrations[id], enabled: !prev.integrations[id].enabled },
      },
    }));
  };

  const connectIntegration = async (id: keyof Settings['integrations']) => {
    let result = { success: false };
    if (id === 'tuya') {
      try {
        const response = await fetch('/api/smarthome/tuya/connect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            clientId: settings.tuyaClientId, 
            clientSecret: settings.tuyaClientSecret,
            region: settings.tuyaRegion 
          }),
        });
        const data = await response.json();
        if (data.status === 'success') result.success = true;
      } catch (e) {
        console.error('Tuya connection failed', e);
      }
    }
    
    if (result.success) {
      setSettings((prev) => ({
        ...prev,
        integrations: {
          ...prev.integrations,
          [id]: { ...prev.integrations[id], connected: true },
        },
      }));
    } else {
      alert('Verbinding mislukt! Check de gegevens.');
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, toggleIntegration, connectIntegration }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
};
