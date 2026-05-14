import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('adeel@example.com');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
      <div className="w-full max-w-sm rounded-xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
        <h1 className="text-xl font-semibold tracking-tight mb-2">Login to Arytic Demo</h1>
        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <label className="block">
            Email
            <input
              type="email"
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block">
            Password
            <input
              type="password"
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-indigo-500 px-3 py-2 font-medium text-slate-50 hover:bg-indigo-400"
          >
            Login
          </button>
        </form>
        <p className="text-xs text-slate-400">
          This is a demo login. In production, this would call a real auth API and store a JWT.
        </p>
      </div>
    </div>
  );
}
