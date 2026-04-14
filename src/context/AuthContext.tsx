import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, User, Badge } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  isAuthReady: boolean;
  awardBadge: (badge: Badge) => void;
  addXP: (amount: number) => void;
  lastEarnedBadge: Badge | null;
  clearLastEarnedBadge: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [lastEarnedBadge, setLastEarnedBadge] = useState<Badge | null>(null);

  useEffect(() => {
    // Mocking auth for now
    const savedUser = localStorage.getItem('shiksha_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
    setIsAuthReady(true);
  }, []);

  const login = async (email: string, pass: string, role: UserRole) => {
    // Mocking login
    const mockUser: User = { 
      uid: '123', 
      email, 
      displayName: role.charAt(0).toUpperCase() + role.slice(1) + ' One', 
      photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`,
      role: role,
      xp: 1250,
      streak: 5,
      badges: [
        { id: 'b1', name: 'Early Bird', description: 'Started learning early in the morning', icon: '🌅', color: 'bg-yellow-100', earnedAt: new Date().toISOString() },
        { id: 'b2', name: 'Fast Learner', description: 'Completed 5 lessons in one day', icon: '⚡', color: 'bg-orange-100', earnedAt: new Date().toISOString() },
      ]
    };
    setUser(mockUser);
    localStorage.setItem('shiksha_user', JSON.stringify(mockUser));
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('shiksha_user');
  };

  const awardBadge = (badge: Badge) => {
    if (!user) return;
    if (user.badges.some(b => b.id === badge.id)) return;

    const updatedUser = {
      ...user,
      badges: [...user.badges, badge],
      xp: user.xp + 500 // Award XP for badge
    };
    setUser(updatedUser);
    setLastEarnedBadge(badge);
    localStorage.setItem('shiksha_user', JSON.stringify(updatedUser));
  };

  const clearLastEarnedBadge = () => setLastEarnedBadge(null);

  const addXP = (amount: number) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      xp: user.xp + amount
    };
    setUser(updatedUser);
    localStorage.setItem('shiksha_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      logout, 
      isAuthReady, 
      awardBadge, 
      addXP, 
      lastEarnedBadge, 
      clearLastEarnedBadge 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
