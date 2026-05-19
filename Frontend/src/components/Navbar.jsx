import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [role, setRole] = useState('candidate'); // candidate | recruiter
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark');
  };

  const toggleMobile = () => setMobileOpen(!mobileOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const navItems = [
    { to: '/', label: 'Onboarding', roles: ['candidate'] },
    { to: '/smart-card', label: 'Smart Card', roles: ['candidate'] },
    { to: '/dashboard', label: 'Dashboard', roles: ['candidate'] },
    { to: '/recruiter', label: 'Recruiter', roles: ['recruiter'] },
  ];

  return (
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Arytic Logo"
            className="w-8 h-8 rounded-md"
          />
          <span className="text-lg font-semibold tracking-tight">
            <span className="text-indigo-400">Arytic</span> Demo
          </span>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-4 text-sm">
          {navItems
            .filter((item) => item.roles.includes(role))
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `hover:text-indigo-300 ${
                    isActive ? 'text-indigo-400' : 'text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>

        {/* ACTION BUTTONS */}
        <div className="hidden md:flex items-center gap-4">

          {/* THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            className="text-slate-300 hover:text-indigo-300 text-sm"
          >
            {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
          </button>

          {/* ROLE SWITCHER */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-md px-2 py-1"
          >
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>

          {/* USER DROPDOWN */}
          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-200"
            >
              👤
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-md shadow-lg text-sm">
                <button className="w-full text-left px-3 py-2 hover:bg-slate-700 text-slate-200">
                  Profile
                </button>
                <button className="w-full text-left px-3 py-2 hover:bg-slate-700 text-slate-200">
                  Settings
                </button>
                <button className="w-full text-left px-3 py-2 hover:bg-slate-700 text-red-400">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-slate-300 hover:text-indigo-300 text-xl"
          onClick={toggleMobile}
        >
          ☰
        </button>
      </div>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <nav className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-3 space-y-3 text-sm">
          {navItems
            .filter((item) => item.roles.includes(role))
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block hover:text-indigo-300 ${
                    isActive ? 'text-indigo-400' : 'text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

          {/* MOBILE THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            className="block text-left text-slate-300 hover:text-indigo-300"
          >
            {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>

          {/* MOBILE ROLE SWITCHER */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-md px-2 py-1 w-full"
          >
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>
        </nav>
      )}
    </header>
  );
}
