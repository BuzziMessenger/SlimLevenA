/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import WeatherWidget from './components/WeatherWidget';
import RadioWidget from './components/RadioWidget';
import SmartHomeWidget from './components/SmartHomeWidget';
import SettingsPage from './components/SettingsPage';
import Auth from './components/Auth';
import { SettingsProvider, useSettings } from './context/SettingsContext';

function Dashboard() {
  const { settings } = useSettings();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <WeatherWidget />
        
        {settings.integrations?.tuya?.enabled && <SmartHomeWidget />}
        {settings.integrations?.icsee?.enabled && (
             <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 h-48 flex items-center justify-center text-gray-500">
                iCSee Camera Live Feed
             </div>
        )}
        
        <RadioWidget />
      </div>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [activePage, setActivePage] = useState('gezin');

  if (!token) return <Auth onLogin={setToken} />;

  return (
    <SettingsProvider>
        <div className="min-h-screen bg-gray-950 text-gray-100 flex">
          <Sidebar activePage={activePage} setActivePage={setActivePage} />
          <main className="flex-1">
            {activePage === 'auth' ? (
              <Auth onLogin={setToken} />
            ) : activePage === 'settings' ? (
              <SettingsPage />
            ) : (
                <Dashboard />
            )}
          </main>
        </div>
    </SettingsProvider>
  );
}
