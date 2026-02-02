import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [podInfo, setPodInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated on mount
    const checkAuth = () => {
      if (authService.isAuthenticated()) {
        setIsAuthenticated(true);
        setUser({
          userId: authService.getUserId(),
          floorId: authService.getFloorId(),
          profile: authService.getProfile(),
        });
        setPodInfo(authService.getPodInfo());
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const signUp = async (userData) => {
    const response = await authService.signUp(userData);
    return response;
  };

  const signInWithEmail = async (credentials) => {
    const response = await authService.signInWithEmail(credentials);
    setIsAuthenticated(true);
    setUser({
      userId: response.profile.user_id,
      floorId: response.pod_info.floor_id,
      profile: response.profile,
    });
    setPodInfo(response.pod_info);
    return response;
  };

  const signInWithMobile = async (credentials) => {
    const response = await authService.signInWithMobile(credentials);
    setIsAuthenticated(true);
    setUser({
      userId: response.profile.user_id,
      floorId: response.pod_info.floor_id,
      profile: response.profile,
    });
    setPodInfo(response.pod_info);
    return response;
  };

  const signOut = () => {
    authService.signOut();
    setIsAuthenticated(false);
    setUser(null);
    setPodInfo(null);
  };

  const updatePodInfo = (newPodInfo) => {
    setPodInfo(newPodInfo);
    localStorage.setItem('xfloor_pod_info', JSON.stringify(newPodInfo));
  };

  const value = {
    isAuthenticated,
    user,
    podInfo,
    loading,
    signUp,
    signInWithEmail,
    signInWithMobile,
    signOut,
    updatePodInfo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
