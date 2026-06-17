import React from 'react';
import { useSettings } from '../context/SettingsContext';

export default function RadioWidget() {
  const { settings } = useSettings();

  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 h-40">
      <h2 className="text-lg font-semibold text-white mb-2">Radio</h2>
      <audio controls className="w-full">
        <source src={settings.radioUrl} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
