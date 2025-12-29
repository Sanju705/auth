'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Box,
  LinearProgress,
  IconButton,
  Chip,
  Typography,
} from '@mui/material';
import { Search, ArrowBack } from '@mui/icons-material';
import Link from 'next/link';
import { useUsersStore } from '@/components/store/useUsersStore';
import { useAuthStore } from '@/components/store/useAuthStore';

export default function UsersPage() {
  const router = useRouter();
  const { logout } = useAuthStore();
  const {
    users,
    total,
    loading,
    fetchUsers,
    searchUsers,
  } = useUsersStore();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchUsers({ limit: rowsPerPage, skip: page * rowsPerPage });
  }, [page, rowsPerPage]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      searchUsers(searchQuery);
    } else {
      fetchUsers({ limit: rowsPerPage, skip: page * rowsPerPage });
    }
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4">Users Management</Typography>
          <IconButton onClick={logout} color="error">
            Logout
          </IconButton>
        </Box>
        
        <Box display="flex" gap={2} mb={3} flexWrap="wrap">
          <TextField
            size="small"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            sx={{ minWidth: 300 }}
          />
          <IconButton onClick={handleSearch} color="primary">
            <Search />
          </IconButton>
        </Box>

        {loading && <LinearProgress />}
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>
                    <Chip label={user.gender} size="small" />
                  </TableCell>
                  <TableCell>{user.company.name}</TableCell>
                  <TableCell>
                    <Link href={`/dashboard/users/${user.id}`} style={{ textDecoration: 'none' }}>
                      <IconButton size="small">View</IconButton>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Container>
  );
}
