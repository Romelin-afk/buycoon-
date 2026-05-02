'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MOCK_PRODUCTS } from '@/lib/data';

// ─── Auth Context ────────────────────────────────────────────────────
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('bc_user');
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    await new Promise(r => setTimeout(r, 800));
    if (password.length < 6) throw new Error('Contraseña incorrecta');
    const mockUser = {
      id: 'me',
      name: email.split('@')[0].replace(/[._]/g, ' '),
      email,
      handle: '@' + email.split('@')[0],
      avatar: 'https://i.pravatar.cc/150?img=5',
      verified: true,
      joinedAt: '2024-01',
    };
    setUser(mockUser);
    localStorage.setItem('bc_user', JSON.stringify(mockUser));
    return mockUser;
  }, []);

  const register = useCallback(async (name, email, password) => {
    await new Promise(r => setTimeout(r, 1000));
    const mockUser = {
      id: 'me',
      name,
      email,
      handle: '@' + name.toLowerCase().replace(/\s+/g, '.'),
      avatar: 'https://i.pravatar.cc/150?img=5',
      verified: false,
      joinedAt: new Date().toISOString().slice(0, 7),
    };
    setUser(mockUser);
    localStorage.setItem('bc_user', JSON.stringify(mockUser));
    return mockUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('bc_user');
    localStorage.removeItem('bc_favorites');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

// ─── Favorites Context ───────────────────────────────────────────────
const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('bc_favorites');
      if (stored) setFavorites(JSON.parse(stored));
    } catch {}
  }, []);

  const persist = (ids) => {
    try { localStorage.setItem('bc_favorites', JSON.stringify(ids)); } catch {}
  };

  const toggle = useCallback((productId) => {
    setFavorites(prev => {
      const next = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      persist(next);
      return next;
    });
  }, []);

  const isFav = useCallback((productId) => favorites.includes(productId), [favorites]);

  const favProducts = MOCK_PRODUCTS.filter(p => favorites.includes(p.id));

  return (
    <FavoritesContext.Provider value={{ favorites, toggle, isFav, favProducts }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider');
  return ctx;
};

// ─── Toast Context ───────────────────────────────────────────────────
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message, type = 'default', duration = 2500) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
};

function ToastContainer({ toasts }) {
  if (!toasts.length) return null;
  const icons = { success: '✓', error: '✕', default: '•' };
  const colors = { success: '#34d399', error: '#E01A4F', default: '#716BC9' };
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className="toast anim-fade-up">
          <span style={{ color: colors[t.type] || colors.default, fontWeight: 700 }}>
            {icons[t.type] || icons.default}
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
