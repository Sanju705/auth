// // import { create } from 'zustand';
// // import { persist } from 'zustand/middleware';
// // import { login } from '@/lib/auth';

// // interface AuthState {
// //   token: string | null;
// //   user: any | null;
// //   isAuthenticated: boolean;
// //   login: (email: string, password: string) => Promise<boolean>;
// //   logout: () => void;
// // }

// // export const useAuthStore = create<AuthState>()(
// //   persist(
// //     (set, get) => ({
// //       token: null,
// //       user: null,
// //       isAuthenticated: false,
// //       login: async (email: string, password: string) => {
// //         try {
// //           const { token, user } = await login(email, password);
// //           set({ token, user, isAuthenticated: true });
// //           return true;
// //         } catch (error) {
// //           return false;
// //         }
// //       },
// //       logout: () => {
// //         set({ token: null, user: null, isAuthenticated: false });
// //       },
// //     }),
// //     {
// //       name: 'auth-storage',
// //     }
// //   )
// // );

// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';
// import { login } from '@/lib/auth';

// interface AuthState {
//   token: string | null;
//   user: any | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>()(
//   persist(
//     (set) => ({
//       token: null,
//       user: null,
//       isAuthenticated: false,
//       login: async (email: string, password: string) => {
//         try {
//           const { token, ...userData } = await login(email, password);
//           set({ token, user: userData, isAuthenticated: true });
//           return true;
//         } catch (error) {
//           console.error('Login failed:', error);
//           return false;
//         }
//       },
//       logout: () => set({ token: null, user: null, isAuthenticated: false }),
//     }),
//     { name: 'auth-storage' }
//   )
// );

// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';
// import { login } from '@/lib/auth';

// interface AuthState {
//   token: string | null;
//   user: any | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>()(
//   persist(
//     (set) => ({
//       token: null,
//       user: null,
//       isAuthenticated: false,
//       login: async (email: string, password: string) => {
//         try {
//           const { token, ...userData } = await login(email, password);
//           set({ token, user: userData, isAuthenticated: true });
//           return true;
//         } catch (error) {
//           console.error('Login failed:', error);
//           return false;
//         }
//       },
//       logout: () => set({ token: null, user: null, isAuthenticated: false }),
//     }),
//     { name: 'auth-storage' }
//   )
// );

// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';
// import { login } from '@/lib/auth';

// interface AuthState {
//   token: string | null;
//   user: any | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// }

// export const useAuthStore = create<AuthState>()(
//   persist(
//     (set) => ({
//       token: null,
//       user: null,
//       isAuthenticated: false,
//       login: async (email: string, password: string) => {
//         try {
//           const { token, ...userData } = await login(email, password);
//           set({ token, user: userData, isAuthenticated: true });
//           return true;
//         } catch (error) {
//           console.error('Login failed:', error);
//           return false;
//         }
//       },
//       logout: () => set({ token: null, user: null, isAuthenticated: false }),
//     }),
//     { name: 'auth-storage' }
//   )
// );

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { login } from '@/lib/auth';

interface AuthState {
  token: string | null;
  user: any | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        console.log('STORE LOGIN CALLED'); // DEBUG
        try {
          const result = await login(email, password);
          console.log('LOGIN SUCCESS:', result); // DEBUG
          set({ 
            token: result.token, 
            user: result, 
            isAuthenticated: true 
          });
          return true;
        } catch (error) {
          console.error('LOGIN ERROR:', error); // DEBUG
          return false;
        }
      },
      logout: () => {
        console.log('LOGOUT CALLED'); // DEBUG
        set({ token: null, user: null, isAuthenticated: false });
      },
    }),
    { name: 'auth-storage' }
  )
);
