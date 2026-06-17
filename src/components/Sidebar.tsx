import React from 'react';
import { Home, Shield, Briefcase, User, LucideIcon, Settings, BookOpen } from 'lucide-react';

interface NavItem {
  name: string;
  icon: LucideIcon;
  id: string;
}

const navItems: NavItem[] = [
  { name: 'Gezin', id: 'gezin', icon: Home },
  { name: 'School & Kinderen', id: 'school', icon: BookOpen },
  { name: 'Werk', id: 'werk', icon: Briefcase },
  { name: 'Privé & Financiën', id: 'prive', icon: User },
  { name: 'Instellingen', id: 'settings', icon: Settings },
];

export default function Sidebar({ activePage, setActivePage }: { activePage: string, setActivePage: (id: string) => void }) {
  return (
    <div className="w-64 h-full bg-gray-900 border-r border-gray-800 p-4 flex flex-col gap-4">
      <h1 className="text-xl font-bold text-white mb-6">Dashboard</h1>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              activePage === item.id ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </button>
        ))}
      </nav>
      <div className="mt-auto border-t border-gray-800 pt-4">
        <button
          onClick={() => setActivePage('auth')}
          className="flex items-center gap-3 p-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg w-full transition-colors"
        >
          <User className="w-5 h-5" />
          Inloggen / Registreren
        </button>
      </div>
    </div>
  );
}
