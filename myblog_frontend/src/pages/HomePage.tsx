import { useEffect, useState } from 'react';
import { Typography, Box, Chip, TextField, InputAdornment, Skeleton } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store';
import { fetchPosts } from '../store/postSlice';
import PostCard from '../components/posts/PostCard';
import type { PostPreview } from '../types';

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, error } = useAppSelector((state) => state.posts);

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('');

  const categories = ['All', 'Technology', 'Travel', 'Food', 'Programming'];

  useEffect(() => {
    dispatch(fetchPosts({
      page: 1,
      limit: 10,
      search: search || undefined,
      category: activeCategory || undefined,
    }));
  }, [dispatch, search, activeCategory]);

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 6, mt: 2 }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2rem', md: '2.5rem' },
            fontWeight: 800,
            mb: 2,
          }}
        >
          Welcome to MyBlog
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: 600,
            mx: 'auto',
            mb: 4,
            fontSize: { xs: '1rem', md: '1.1rem' },
          }}
        >
          Thoughts on technology, programming, and life. Written by someone who loves building things.
        </Typography>

        {/* Search Bar */}
        <TextField
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          variant="outlined"
          size="small"
          sx={{ maxWidth: 400, width: '100%' }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      {/* Category Pills */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: 1,
          mb: 4,
          overflowX: 'auto',
          pb: 1,
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() => setActiveCategory(cat === 'All' ? '' : cat.toLowerCase())}
            color={activeCategory === cat.toLowerCase() || (cat === 'All' && !activeCategory) ? 'primary' : 'default'}
            variant={activeCategory === cat.toLowerCase() || (cat === 'All' && !activeCategory) ? 'filled' : 'outlined'}
            sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}
          />
        ))}
      </Box>

      {/* Error State */}
      {error && (
        <Typography sx={{ color: 'error.main', textAlign: 'center', my: 4 }}>
          {error}
        </Typography>
      )}

      {/* Posts Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 3,
        }}
      >
        {loading
          ? Array.from(new Array(6)).map((_, i) => (
              <Box key={i}>
                <Skeleton variant="rounded" height={200} />
                <Skeleton variant="text" sx={{ mt: 1 }} height={30} width="80%" />
                <Skeleton variant="text" height={20} width="60%" />
              </Box>
            ))
          : posts.map((post: PostPreview) => (
              <PostCard key={post._id} post={post} />
            ))}
      </Box>

      {/* Empty State */}
      {!loading && posts.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h5" sx={{ color: 'text.secondary', mb: 1 }}>
            No posts found
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {search || activeCategory
              ? 'Try adjusting your search or filters.'
              : 'Check back soon for new articles.'}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default HomePage;