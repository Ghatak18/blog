import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import type { PostPreview } from '../types';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid as Grid,
  Skeleton,
} from '@mui/material';
import { Edit, Article, Category, TrendingUp, Add } from '@mui/icons-material';
import { useAppSelector } from '../store';
import api from '../api/client';

interface DashboardStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalCategories: number;
  totalViews: number;
}

const AdminDashboard = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
  try {
    const [postsRes, categoriesRes] = await Promise.all([
      api.get('/admin/posts', { params: { limit: 1000 } }),
      api.get('/categories'),
    ]);

    const posts: PostPreview[] = postsRes.data.data || [];
    const totalViews = posts.reduce((sum, p) => sum + (p.viewCount || 0), 0);

    setStats({
      totalPosts: postsRes.data.meta?.total || 0,
      publishedPosts: posts.filter((p) => p.status === 'published').length,
      draftPosts: posts.filter((p) => p.status === 'draft').length,
      totalCategories: categoriesRes.data.data?.length || 0,
      totalViews,
    });
  } catch (err) {
    console.error('Failed to fetch stats:', err);
  } finally {
    setLoading(false);
  }
};
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Posts', value: stats?.totalPosts, icon: <Article />, color: '#2563EB', link: '/admin/posts' },
    { label: 'Published', value: stats?.publishedPosts, icon: <TrendingUp />, color: '#10B981', link: '/admin/posts?status=published' },
    { label: 'Drafts', value: stats?.draftPosts, icon: <Edit />, color: '#F59E0B', link: '/admin/posts?status=draft' },
    { label: 'Categories', value: stats?.totalCategories, icon: <Category />, color: '#7C3AED', link: '/admin/categories' },
  ];

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Welcome back{user?.displayname ? `, ${user.displayname}` : ''}
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>
            Here's what's happening with your blog.
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/admin/posts/new"
          variant="contained"
          startIcon={<Add />}
          sx={{ borderRadius: '12px', px: 3, py: 1.5, fontWeight: 700 }}
        >
          New Post
        </Button>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {loading
          ? Array.from(new Array(4)).map((_, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                <Skeleton variant="rounded" height={140} sx={{ borderRadius: '16px' }} />
              </Grid>
            ))
          : statCards.map((stat) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.label}>
                <Card
                  component={RouterLink}
                  to={stat.link}
                  sx={{
                    textDecoration: 'none',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    height: '100%',
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 2,
                      }}
                    >
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        {stat.label}
                      </Typography>
                      <Box
                        sx={{
                          bgcolor: `${stat.color}15`,
                          borderRadius: '12px',
                          p: 1,
                          display: 'flex',
                          color: stat.color,
                        }}
                      >
                        {stat.icon}
                      </Box>
                    </Box>
                    <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>
                      {stat.value ?? '-'}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
      </Grid>

      {/* Total Views Card */}
      <Card sx={{ borderRadius: '16px', mb: 4 }}>
        <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              bgcolor: '#2563EB15',
              borderRadius: '14px',
              p: 2,
              color: '#2563EB',
            }}
          >
            <TrendingUp sx={{ fontSize: 32 }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              Total Views
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              {loading ? <Skeleton width={60} /> : stats?.totalViews ?? 0}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Quick Actions
      </Typography>
      <Grid container spacing={2}>
        {[
          { label: 'View All Posts', to: '/admin/posts', color: 'primary' },
          { label: 'Create New Post', to: '/admin/posts/new', color: 'primary' },
          { label: 'Manage Categories', to: '/admin/categories', color: 'secondary' },
          { label: 'View Blog', to: '/', color: 'secondary' },
        ].map((action) => (
          <Grid size={{ xs: 12, sm: 6 }} key={action.label}>
            <Button
              component={RouterLink}
              to={action.to}
              variant="outlined"
              color={action.color as 'primary' | 'secondary'}
              fullWidth
              sx={{
                py: 2,
                borderRadius: '12px',
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
              }}
            >
              {action.label}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminDashboard;