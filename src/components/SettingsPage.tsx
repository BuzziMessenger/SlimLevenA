import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';

export default function SettingsPage() {
  const { settings, updateSettings, toggleIntegration, connectIntegration } = useSettings();

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Instellingen opgeslagen!');
  };

  return (
    <div className="p-8 max-w-4xl text-white">
      <h1 className="text-3xl font-bold mb-6">Instellingen</h1>

      {/* Integrations Section */}
      <section className="bg-gray-800 p-6 rounded-xl mb-6">
        <h2 className="text-xl font-semibold mb-4">Apps & Integraties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(settings.integrations).map(([id, integration]) => (
            <div key={id} className="bg-gray-900 p-4 rounded-lg flex items-center justify-between border border-gray-700">
              <div>
                <h3 className="font-medium">{integration.name}</h3>
                <p className={`text-sm ${integration.connected ? 'text-green-400' : 'text-red-400'}`}>
                  {integration.connected ? 'Verbonden' : 'Niet verbonden'}
                </p>
              </div>
              <div className="flex gap-2">
                {!integration.connected ? (
                  <button onClick={() => connectIntegration(id as any)} className="bg-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-700">
                    Verbind
                  </button>
                ) : (
                  <button onClick={() => toggleIntegration(id as any)} className={`px-3 py-1 rounded text-sm ${integration.enabled ? 'bg-gray-600' : 'bg-green-600'}`}>
                    {integration.enabled ? 'Uitschakelen' : 'Inschakelen'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Configuration Section */}
      <form onSubmit={handleUpdate} className="space-y-6 bg-gray-800 p-6 rounded-xl">
        <h2 className="text-xl font-semibold">Persoonlijke Voorkeuren</h2>
        <div>
          <label className="block text-sm font-medium text-gray-400">Woonplaats (Buienradar)</label>
          <input 
            type="text" 
            value={settings.location} 
            onChange={(e) => updateSettings({ location: e.target.value })}
            className="w-full bg-gray-900 border border-gray-700 p-2 rounded mt-1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400">Radio Stream URL</label>
          <input 
            type="text" 
            value={settings.radioUrl} 
            onChange={(e) => updateSettings({ radioUrl: e.target.value })}
            className="w-full bg-gray-900 border border-gray-700 p-2 rounded mt-1"
          />
        </div>
        <div className="border-t border-gray-700 pt-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Tuya/SmartLife API Credentials</h2>
          <p className="text-sm text-gray-400 mb-4">Ga naar Tuya Developer Portal om deze te genereren.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium text-gray-400">Client ID</label>
               <input type="text" value={settings.tuyaClientId} onChange={(e) => updateSettings({ tuyaClientId: e.target.value })} className="w-full bg-gray-900 border border-gray-700 p-2 rounded mt-1" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-400">Client Secret</label>
               <input type="password" value={settings.tuyaClientSecret} onChange={(e) => updateSettings({ tuyaClientSecret: e.target.value })} className="w-full bg-gray-900 border border-gray-700 p-2 rounded mt-1" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-400">Regio (bijv. EU)</label>
               <input type="text" value={settings.tuyaRegion} onChange={(e) => updateSettings({ tuyaRegion: e.target.value })} className="w-full bg-gray-900 border border-gray-700 p-2 rounded mt-1" />
             </div>
          </div>
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          Opslaan
        </button>
      </form>
    </div>
  );
}
