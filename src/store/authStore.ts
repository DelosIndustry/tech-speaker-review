import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthState, LoginFormData, SignupFormData } from '@/types';

interface AuthStore extends AuthState {
  // Actions
  login: (data: LoginFormData) => Promise<void>;
  signup: (data: SignupFormData) => Promise<void>;
  logout: () => void;
  resetPassword: (email: string) => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
}

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Demo user for testing
const demoUser: User = {
  id: 'user_demo_001',
  email: 'demo@techspeaker.ai',
  name: '김연구',
  plan: 'pro',
  createdAt: new Date().toISOString(),
  paperCount: 12,
  monthlyLimit: 50,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login Action
      login: async (data: LoginFormData) => {
        set({ isLoading: true, error: null });
        
        try {
          await delay(1000); // Simulate API call
          
          // Demo login validation
          if (data.email === 'demo@techspeaker.ai' && data.password === 'demo1234') {
            set({
              user: demoUser,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else if (data.email && data.password.length >= 6) {
            // Accept any valid-looking credentials for demo
            const newUser: User = {
              id: `user_${Date.now()}`,
              email: data.email,
              name: data.email.split('@')[0],
              plan: 'free',
              createdAt: new Date().toISOString(),
              paperCount: 0,
              monthlyLimit: 5,
            };
            set({
              user: newUser,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error('이메일 또는 비밀번호가 올바르지 않습니다.');
          }
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : '로그인에 실패했습니다.',
          });
          throw error;
        }
      },

      // Signup Action
      signup: async (data: SignupFormData) => {
        set({ isLoading: true, error: null });
        
        try {
          await delay(1500); // Simulate API call
          
          if (!data.agreeToTerms) {
            throw new Error('서비스 이용약관에 동의해주세요.');
          }

          if (data.password !== data.confirmPassword) {
            throw new Error('비밀번호가 일치하지 않습니다.');
          }

          if (data.password.length < 6) {
            throw new Error('비밀번호는 최소 6자 이상이어야 합니다.');
          }

          const newUser: User = {
            id: `user_${Date.now()}`,
            email: data.email,
            name: data.name,
            plan: 'free',
            createdAt: new Date().toISOString(),
            paperCount: 0,
            monthlyLimit: 5,
          };

          set({
            user: newUser,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : '회원가입에 실패했습니다.',
          });
          throw error;
        }
      },

      // Logout Action
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      },

      // Reset Password Action
      resetPassword: async (email: string) => {
        set({ isLoading: true, error: null });
        
        try {
          await delay(1000);
          
          if (!email.includes('@')) {
            throw new Error('유효한 이메일 주소를 입력해주세요.');
          }

          // Simulate successful password reset email sent
          set({ isLoading: false });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : '비밀번호 재설정에 실패했습니다.',
          });
          throw error;
        }
      },

      // Update User
      updateUser: (userData: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({
            user: { ...user, ...userData },
          });
        }
      },

      // Clear Error
      clearError: () => {
        set({ error: null });
      },

      // Set Loading
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
