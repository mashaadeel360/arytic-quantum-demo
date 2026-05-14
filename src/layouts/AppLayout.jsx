import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import TopBar from '../components/TopBar.jsx';
import Sidebar from '../components/Sidebar.jsx';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useApp();

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-950 text-slate-50 flex">
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* Main area */}
        <div className="flex-1 flex flex-col">
          <TopBar onMenuClick={() => setSidebarOpen((o) => !o)} />
          <main className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
