'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  Typography,
  Box,
  Chip,
  Divider,
  Button,
  Avatar,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useUsersStore } from '@/components/store/useUsersStore';

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { fetchUser } = useUsersStore();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      if (params.id) {
        const userData = await fetchUser(Number(params.id));
        setUser(userData);
        setLoading(false);
      }
    };
    loadUser();
  }, [params.id]);

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Paper sx={{ p: 4 }}>Loading...</Paper>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Paper sx={{ p: 4 }}>User not found</Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <Button startIcon={<ArrowBack />} onClick={() => router.push('/dashboard/users')}>
            Back to Users
          </Button>
        </Box>

        <Box display="flex" gap={4} flexDirection={{ xs: 'column', md: 'row' }}>
          <Box flex={1}>
            <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}>
              {user.firstName[0]}{user.lastName[0]}
            </Avatar>
            <Typography variant="h4" textAlign="center" gutterBottom>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center">
              {user.email}
            </Typography>
          </Box>

          <Box flex={2}>
            <Box display="flex" flexDirection="column" gap={2}>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">Phone</Typography>
                <Typography>{user.phone}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">Gender</Typography>
                <Chip label={user.gender} color="primary" />
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">Company</Typography>
                <Typography>{user.company.name}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">Address</Typography>
                <Typography>{`${user.address.address}, ${user.address.city}`}</Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
