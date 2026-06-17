import React from 'react';

export default function SmartHomeWidget() {
  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-700 h-48">
      <h2 className="text-lg font-semibold text-white mb-4">Smart Home</h2>
      <div className="flex flex-wrap gap-2">
        {['Woonkamer Lamp', 'Keuken Lamp', 'Camera Tuin'].map((device) => (
          <button key={device} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            {device}
          </button>
        ))}
      </div>
    </div>
  );
}
