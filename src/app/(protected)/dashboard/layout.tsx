import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/components/store/useAuthStore';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { logout } = useAuthStore();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" flexGrow={1}>
            Admin Dashboard
          </Typography>
          <Button color="inherit" component={Link} href="/dashboard/users">
            Users
          </Button>
          <Button color="inherit" component={Link} href="/dashboard/products">
            Products
          </Button>
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Box component="main" flexGrow={1} sx={{ p: 3 }}>
        {children}
      </Box>
    </Box>
  );
}
