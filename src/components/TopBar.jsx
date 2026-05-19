import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import SearchBar from './SearchBar.jsx';

export default function TopBar({ onMenuClick }) {
  const { theme, setTheme, role, setRole, user, logout, notifications, markNotificationsRead } =
    useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3 gap-3">
        {/* Left: mobile menu + title */}
        <div className="flex items-center gap-2">
          <button
            className="md:hidden text-slate-300 hover:text-indigo-300 text-xl"
            onClick={onMenuClick}
          >
            ☰
          </button>
          <span className="hidden md:inline text-sm text-slate-400">
            {role === 'candidate' ? 'Candidate view' : 'Recruiter view'}
          </span>
        </div>

        {/* Center: search */}
        <div className="flex-1 max-w-md">
          <SearchBar />
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-3 text-sm">
          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="text-slate-300 hover:text-indigo-300"
          >
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>

          {/* Role */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-md px-2 py-1"
          >
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen((o) => !o);
                markNotificationsRead();
              }}
              className="relative w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-200 hover:text-indigo-300"
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] rounded-full px-1">
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-md shadow-lg text-xs z-50">
                <div className="px-3 py-2 border-b border-slate-800 font-semibold text-slate-200">
                  Notifications
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 && (
                    <div className="px-3 py-2 text-slate-400">No notifications</div>
                  )}
                  {notifications.map((n) => (
                    <div key={n.id} className="px-3 py-2 text-slate-200 border-b border-slate-800">
                      {n.text}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen((o) => !o)}
              className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-200"
            >
              {user ? user.name.charAt(0).toUpperCase() : '👤'}
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-slate-900 border border-slate-700 rounded-md shadow-lg text-xs z-50">
                <div className="px-3 py-2 border-b border-slate-800 text-slate-200">
                  {user ? user.name : 'Guest'}
                </div>
                {!user && (
                  <a
                    href="/login"
                    className="block px-3 py-2 hover:bg-slate-800 text-slate-200"
                  >
                    Login
                  </a>
                )}
                {user && (
                  <>
                    <button className="w-full text-left px-3 py-2 hover:bg-slate-800 text-slate-200">
                      Profile
                    </button>
                    <button
                      onClick={logout}
                      className="w-full text-left px-3 py-2 hover:bg-slate-800 text-red-400"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
