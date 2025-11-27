import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { User, UserSettings, SubscriptionTier } from '@/types/stock';

interface UserStore {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  updateUser: (updates: Partial<User>) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  logout: () => void;
  
  // Computed
  hasProAccess: () => boolean;
  getAIAnalysisLimit: () => number;
}

const defaultSettings: UserSettings = {
  theme: 'dark',
  notifications: true,
  language: 'ko',
  defaultView: 'grid',
};

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        isLoading: false,
        
        // Set user
        setUser: (user) => {
          set({ 
            user, 
            isAuthenticated: !!user 
          });
        },
        
        // Update user
        updateUser: (updates) => {
          const currentUser = get().user;
          if (currentUser) {
            set({
              user: { ...currentUser, ...updates }
            });
          }
        },
        
        // Update settings
        updateSettings: (settings) => {
          const currentUser = get().user;
          if (currentUser) {
            set({
              user: {
                ...currentUser,
                settings: { ...currentUser.settings, ...settings }
              }
            });
          }
        },
        
        // Logout
        logout: () => {
          set({
            user: null,
            isAuthenticated: false
          });
        },
        
        // Check pro access
        hasProAccess: () => {
          const user = get().user;
          if (!user) return false;
          return ['pro', 'premium', 'enterprise'].includes(user.subscriptionTier);
        },
        
        // Get AI analysis limit
        getAIAnalysisLimit: () => {
          const user = get().user;
          if (!user) return 0;
          
          const limits: Record<SubscriptionTier, number> = {
            free: 5,
            pro: 50,
            premium: -1, // unlimited
            enterprise: -1,
          };
          
          return limits[user.subscriptionTier];
        },
      }),
      {
        name: 'user-storage',
        partialize: (state) => ({
          user: state.user,
        }),
      }
    )
  )
);