import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Gig, Application, UserStats, CompletedGig } from '@/types';
import { 
  mockUsers, 
  mockGigs, 
  mockApplications, 
  mockUserStats, 
  mockCompletedGigs 
} from '@/data/mockData';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  gigs: Gig[];
  applications: Application[];
  userStats: UserStats;
  completedGigs: CompletedGig[];
  login: (email: string, password: string) => boolean;
  register: (userData: Omit<User, 'id'>) => boolean;
  logout: () => void;
  applyToGig: (gigId: string, message: string) => void;
  hasApplied: (gigId: string) => boolean;
  createGig: (gigData: Omit<Gig, 'id' | 'createdAt'>) => void;
  updateApplicationStatus: (applicationId: string, status: Application['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(mockUsers[0]);
  const [users] = useState<User[]>(mockUsers);
  const [gigs, setGigs] = useState<Gig[]>(mockGigs);
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [userStats] = useState<UserStats>(mockUserStats);
  const [completedGigs] = useState<CompletedGig[]>(mockCompletedGigs);

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const register = (userData: Omit<User, 'id'>): boolean => {
    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}`,
    };
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const applyToGig = (gigId: string, message: string) => {
    if (!currentUser) return;

    const newApplication: Application = {
      id: `app-${Date.now()}`,
      gigId,
      userId: currentUser.id,
      message,
      status: 'En revisión',
      appliedAt: new Date().toISOString(),
    };

    setApplications(prev => [...prev, newApplication]);
  };

  const hasApplied = (gigId: string): boolean => {
    if (!currentUser) return false;
    return applications.some(app => app.gigId === gigId && app.userId === currentUser.id);
  };

  const createGig = (gigData: Omit<Gig, 'id' | 'createdAt'>) => {
    const newGig: Gig = {
      ...gigData,
      id: `gig-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isNew: true,
    };
    setGigs(prev => [newGig, ...prev]);
  };

  const updateApplicationStatus = (applicationId: string, status: Application['status']) => {
    setApplications(prev =>
      prev.map(app => (app.id === applicationId ? { ...app, status } : app))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        gigs,
        applications,
        userStats,
        completedGigs,
        login,
        register,
        logout,
        applyToGig,
        hasApplied,
        createGig,
        updateApplicationStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
