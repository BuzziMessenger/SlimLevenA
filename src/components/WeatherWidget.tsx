import React from 'react';
import { useSettings } from '../context/SettingsContext';

export default function WeatherWidget() {
  const { settings } = useSettings();

  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 h-64 overflow-hidden">
      <h2 className="text-lg font-semibold text-white mb-2">Weer: {settings.location}</h2>
      <iframe 
        src="https://www.buienradar.nl/" 
        className="w-full h-full rounded"
        title="Buienradar"
      />
    </div>
  );
}
