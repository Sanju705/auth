// 'use client';

// import { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { useRouter } from 'next/navigation';
// import {
//   Container,
//   Paper,
//   TextField,
//   Button,
//   Typography,
//   Box,
//   Alert,
//   CircularProgress,
// } from '@mui/material';
// import { Login } from '@mui/icons-material';
// import { z } from 'zod';
// import { useAuthStore } from '@/components/store/useAuthStore';

// const loginSchema = z.object({
//   email: z.string().email('Invalid email'),
//   password: z.string().min(1, 'Password is required'),
// });

// type LoginForm = z.infer<typeof loginSchema>;

// export default function LoginPage() {
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuthStore();
//   const router = useRouter();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginForm>({
//     resolver: zodResolver(loginSchema),
//   });

//   const onSubmit = async (data: LoginForm) => {
//     setLoading(true);
//     setError('');
//     const success = await login(data.email, data.password);
//     setLoading(false);
//     if (success) {
//       router.push('/dashboard');
//     } else {
//       setError('Invalid credentials');
//     }
//   };

//   return (
//     <Container
//       maxWidth="sm"
//       sx={{
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         minHeight: '100vh',
//         p: 3,
//       }}
//     >
//       <Paper elevation={8} sx={{ p: 4, width: '100%' }}>
//         <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
//           <Login sx={{ fontSize: 48, color: 'primary.main' }} />
//           <Typography variant="h4" component="h1" gutterBottom>
//             Admin Login
//           </Typography>
          
//           {error && <Alert severity="error">{error}</Alert>}
          
//           <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
//             <TextField
//               fullWidth
//               label="Email"
//               margin="normal"
//               {...register('email')}
//               error={!!errors.email}
//               helperText={errors.email?.message}
//             />
//             <TextField
//               fullWidth
//               label="Password"
//               type="password"
//               margin="normal"
//               {...register('password')}
//               error={!!errors.password}
//               helperText={errors.password?.message}
//             />
//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               size="large"
//               startIcon={loading ? <CircularProgress size={20} /> : null}
//               disabled={loading}
//               sx={{ mt: 2, py: 1.5 }}
//             >
//               {loading ? 'Signing in...' : 'Sign In'}
//             </Button>
//           </Box>
//         </Box>
//       </Paper>
//     </Container>
//   );
// }

// 'use client';
// export default function Login() {
//   return <div style={{ padding: '50px', textAlign: 'center', background: '#0f172a', minHeight: '100vh', color: 'white' }}>
//     <h1>Login Page - Add Auth Files Next</h1>
//     <p>Copy AuthStore files to continue...</p>
//   </div>;
// }

// 'use client';

// import { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { useRouter } from 'next/navigation';
// import {
//   Container, Paper, TextField, Button, Typography, Box, Alert, CircularProgress,
// } from '@mui/material';
// import { Login as LoginIcon } from '@mui/icons-material';
// import { useAuthStore } from '@/components/store/useAuthStore';

// interface LoginForm {
//   email: string;
//   password: string;
// }

// export default function LoginPage() {
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuthStore();
//   const router = useRouter();

//   const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

//   const onSubmit = async (data: LoginForm) => {
//     setLoading(true);
//     setError('');
//     const success = await login(data.email, data.password);
//     setLoading(false);
//     if (!success) setError('Invalid credentials');
//   };

//   return (
//     <Container maxWidth="sm" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', p: 3 }}>
//       <Paper elevation={8} sx={{ p: 4, width: '100%' }}>
//         <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
//           <LoginIcon sx={{ fontSize: 48, color: 'primary.main' }} />
//           <Typography variant="h4" component="h1" gutterBottom>Admin Login</Typography>
//           {error && <Alert severity="error">{error}</Alert>}
//           <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
//             <TextField
//               fullWidth label="Email" margin="normal"
//               {...register('email', { required: 'Email is required' })}
//               error={!!errors.email} helperText={errors.email?.message}
//             />
//             <TextField
//               fullWidth label="Password" type="password" margin="normal"
//               {...register('password', { required: 'Password is required' })}
//               error={!!errors.password} helperText={errors.password?.message}
//             />
//             <Button type="submit" fullWidth variant="contained" size="large"
//               startIcon={loading ? <CircularProgress size={20} /> : null}
//               disabled={loading} sx={{ mt: 2, py: 1.5 }}>
//               {loading ? 'Signing in...' : 'Sign In'}
//             </Button>
//             <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
//               Demo: kminchelle@redhold.org / kminchelle1
//             </Typography>
//           </Box>
//         </Box>
//       </Paper>
//     </Container>
//   );
// }

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container, Paper, TextField, Button, Typography, Box, Alert,
} from '@mui/material';
import { useAuthStore } from '@/components/store/useAuthStore';

export default function LoginPage() {
  const [email, setEmail] = useState('kminchelle@redhold.org');
  const [password, setPassword] = useState('kminchelle1');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    console.log('SUBMIT:', { email, password }); // DEBUG
    
    const success = await login(email, password);
    
    console.log('LOGIN RESULT:', success); // DEBUG
    
    setLoading(false);
    if (success) {
      router.push('/dashboard/users');
    } else {
      setError('Login failed. Check console (F12)');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', p: 3 }}>
      <Paper elevation={8} sx={{ p: 4, width: '100%' }}>
        <Typography variant="h4" align="center" gutterBottom>Admin Login</Typography>
        
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth label="Email" margin="normal" value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth label="Password" type="password" margin="normal" value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {error && <Alert severity="error">{error}</Alert>}
          
          <Button type="submit" fullWidth variant="contained" disabled={loading} sx={{ mt: 2 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
          
          <Typography variant="body2" sx={{ mt: 2, textAlign: 'center', color: 'text.secondary' }}>
            Demo: kminchelle@redhold.org / kminchelle1
          </Typography>
          
          <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.900', borderRadius: 1 }}>
            <Typography variant="caption">Press F12 → Console to see debug logs</Typography>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}
