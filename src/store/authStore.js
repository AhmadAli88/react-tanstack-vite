import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      // Actions
      updateUser: (userData) => {
        console.log('Auth Store - updateUser called with:', userData);
        set({
          user: userData,
          token: userData.data.access_token,
          isAuthenticated: true
        });
        
        // Also store in localStorage for compatibility
        const userDataForStorage = {
          user: userData.data,
          token: userData.data.access_token,
          role: userData.data.userRole
        };
        localStorage.setItem('dummy_user', JSON.stringify(userDataForStorage));
        console.log('Auth Store - Updated state and localStorage');
      },
      
      clearUser: () => {
        console.log('Auth Store - clearUser called');
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
        localStorage.removeItem('dummy_user');
        console.log('Auth Store - User cleared');
      },
      
      // Initialize from localStorage if available
      initializeAuth: () => {
        const storedUser = localStorage.getItem('dummy_user');
        if (storedUser) {
          try {
            const userData = JSON.parse(storedUser);
            if (userData.token) {
              set({
                user: { data: userData.user },
                token: userData.token,
                isAuthenticated: true
              });
              console.log('Auth Store - Initialized from localStorage');
            }
          } catch (error) {
            console.error('Auth Store - Error initializing from localStorage:', error);
            localStorage.removeItem('dummy_user');
          }
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;