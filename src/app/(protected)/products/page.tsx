'use client';

import { useEffect, useState } from 'react';
import {
  Container,
  Paper,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  TablePagination,
  Chip,
  LinearProgress,
  IconButton,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import Link from 'next/link';
import { useProductsStore } from '@/components/store/useProductsStore';

export default function ProductsPage() {
  const {
    products,
    total,
    categories,
    loading,
    fetchProducts,
    searchProducts,
    fetchCategories,
  } = useProductsStore();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchCategories();
    fetchProducts({ limit: rowsPerPage, skip: page * rowsPerPage });
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      searchProducts(searchQuery);
    } else {
      fetchProducts({ 
        limit: rowsPerPage, 
        skip: page * rowsPerPage,
        category: selectedCategory || undefined 
      });
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    fetchProducts({ limit: rowsPerPage, skip: 0, category });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" mb={3}>Products Management</Typography>
        
        <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
          <TextField
            size="small"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            sx={{ minWidth: 250 }}
          />
          <IconButton onClick={handleSearch} color="primary">
            <Search />
          </IconButton>
          
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={selectedCategory}
              label="Category"
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {loading && <LinearProgress />}

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <Link href={`/dashboard/products/${product.id}`} style={{ textDecoration: 'none' }}>
                <Card sx={{ height: '100%', transition: 'transform 0.2s' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.thumbnail}
                    alt={product.title}
                  />
                  <CardContent>
                    <Typography variant="h6" gutterBottom noWrap>
                      {product.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      {product.category}
                    </Typography>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6" color="primary">
                        ${product.price}
                      </Typography>
                      <Chip label={`${product.rating}/5`} size="small" />
                    </Box>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>

        <TablePagination
          rowsPerPageOptions={[10, 20, 50]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
        />
      </Paper>
    </Container>
  );
}
