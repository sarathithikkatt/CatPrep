import { createContext, useContext } from 'react';

export const AuthContext = createContext({
  currentUser: null,
  authLoading: true,
  isConfigured: false,
  syncStatus: 'guest',
  setSyncStatus: () => {},
  loginWithGoogle: async () => {},
  logout: async () => {}
});

export const useAuth = () => useContext(AuthContext);
