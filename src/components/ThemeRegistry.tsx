// 'use client';

// import * as React from 'react';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { CacheProvider } from '@emotion/react';
// import createCache from '@emotion/cache';
// import { darkTheme } from '@/lib/theme';

// const cache = createCache({
//   key: 'mui',
//   prepend: true,
// });

// export default function ThemeRegistry({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <CacheProvider value={cache}>
//       <ThemeProvider theme={darkTheme}>
//         <CssBaseline />
//         {children}
//       </ThemeProvider>
//     </CacheProvider>
//   );
// }

// 'use client';

// import * as React from 'react';
// import { ThemeProvider, createTheme } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { CacheProvider } from '@emotion/react';
// import createCache from '@emotion/cache';

// const cache = createCache({ key: 'mui', prepend: true });

// const darkTheme = createTheme({
//   palette: {
//     mode: 'dark',
//     primary: { main: '#6366f1' },
//     background: {
//       default: '#0f172a',
//       paper: '#1e293b',
//     },
//   },
// });

// export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
//   return (
//     <CacheProvider value={cache}>
//       <ThemeProvider theme={darkTheme}>
//         <CssBaseline />
//         {children}
//       </ThemeProvider>
//     </CacheProvider>
//   );
// }

'use client';
import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const cache = createCache({ key: 'mui', prepend: true });
const darkTheme = createTheme({
  palette: { mode: 'dark', primary: { main: '#6366f1' }, background: { default: '#0f172a', paper: '#1e293b' } }
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
