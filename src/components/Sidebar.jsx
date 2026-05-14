import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

const navItems = [
  { to: '/', label: 'Onboarding', roles: ['candidate'] },
  { to: '/smart-card', label: 'Smart Card', roles: ['candidate'] },
  { to: '/dashboard', label: 'Dashboard', roles: ['candidate'] },
  { to: '/recruiter', label: 'Recruiter', roles: ['recruiter'] },
];

export default function Sidebar({ open, setOpen }) {
  const { role } = useApp();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col w-56 border-r border-slate-800 bg-slate-900/80">
        <div className="px-4 py-3 flex items-center gap-2 border-b border-slate-800">
          <img src="/logo.png" alt="Arytic Logo" className="w-8 h-8 rounded-md" />
          <span className="text-sm font-semibold">
            <span className="text-indigo-400">Arytic</span> Demo
          </span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          {navItems
            .filter((item) => item.roles.includes(role))
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 hover:bg-slate-800 ${
                    isActive ? 'bg-slate-800 text-indigo-300' : 'text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>
      </aside>

      {/* Mobile sidebar (overlay) */}
      {open && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-56 bg-slate-900 border-r border-slate-800">
            <div className="px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <span className="text-sm font-semibold">
                <span className="text-indigo-400">Arytic</span> Demo
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-indigo-300 text-lg"
              >
                ✕
              </button>
            </div>
            <nav className="px-3 py-4 space-y-1 text-sm">
              {navItems
                .filter((item) => item.roles.includes(role))
                .map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 hover:bg-slate-800 ${
                        isActive ? 'bg-slate-800 text-indigo-300' : 'text-slate-300'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
            </nav>
          </div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </>
  );
}
