import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [role, setRole] = useState('candidate'); // candidate | recruiter
  const [user, setUser] = useState(null);        // { name, email } or null
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New match: QuantumEdge Systems', read: false },
    { id: 2, text: 'Profile completeness reached 80%', read: false },
  ]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const login = (email, password) => {
    // Fake auth – replace with real API later
    const fakeToken = 'fake-jwt-token';
    localStorage.setItem('token', fakeToken);
    setUser({ name: 'Adeel Shah', email });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const markNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        role,
        setRole,
        user,
        login,
        logout,
        notifications,
        markNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
