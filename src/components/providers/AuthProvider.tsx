// 'use client';

// import { useEffect } from 'react';
// import { useRouter, usePathname } from 'next/navigation';
// import { useAuthStore } from '@/components/store/useAuthStore';

// export default function AuthProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const { isAuthenticated, token } = useAuthStore();
//   const router = useRouter();
//   const pathname = usePathname();

//   useEffect(() => {
//     if (!token && pathname.startsWith('/dashboard')) {
//       router.push('/login');
//     } else if (token && pathname === '/login') {
//       router.push('/dashboard');
//     }
//   }, [token, pathname, router]);

//   return <>{children}</>;
// }

'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/components/store/useAuthStore';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, token } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!token && pathname.startsWith('/dashboard')) {
      router.replace('/login');
    } else if (token && pathname === '/login') {
      router.replace('/dashboard/users');
    }
  }, [token, pathname, router]);

  return <>{children}</>;
}
