
import React, { useState } from 'react';

export default function Auth({ onLogin }: { onLogin: (token: string) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (data.status === 'success') {
      if (isLogin) onLogin(data.token);
      else setIsLogin(true);
    } else {
      alert(data.message || 'Fout bij authenticatie');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">{isLogin ? 'Inloggen' : 'Registreren'}</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-900 p-2 rounded mb-4" />
        <input type="password" placeholder="Wachtwoord" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-gray-900 p-2 rounded mb-6" />
        <button type="submit" className="w-full bg-blue-600 p-2 rounded">{isLogin ? 'Inloggen' : 'Registreren'}</button>
        <p className="mt-4 text-sm text-center cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Nog geen account? Registreer nu' : 'Al een account? Log in'}
        </p>
      </form>
    </div>
  );
}
