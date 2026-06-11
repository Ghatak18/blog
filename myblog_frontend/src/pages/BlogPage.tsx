import { useEffect } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Chip,
  Stack,
  Skeleton,
  Avatar,
  Divider,
  Button,
} from '@mui/material';
import { AccessTime, Visibility, ArrowBack, CalendarToday } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store';
import { fetchPostBySlug } from '../store/postSlice';
import MarkdownViewer from '../components/markdown/MarkDownViewer';

const BlogPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { currentPost: post, loading, error } = useAppSelector((state) => state.posts);

  useEffect(() => {
    if (slug) {
      dispatch(fetchPostBySlug(slug));
    }
  }, [dispatch, slug]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Loading state
  if (loading) {
    return (
      <Box sx={{ maxWidth: 768, mx: 'auto', px: { xs: 2, md: 0 } }}>
        <Skeleton variant="rounded" height={400} sx={{ mb: 3, borderRadius: '16px' }} />
        <Skeleton variant="text" height={50} width="80%" />
        <Skeleton variant="text" height={20} width="40%" sx={{ mb: 2 }} />
        <Skeleton variant="text" height={20} />
        <Skeleton variant="text" height={20} />
        <Skeleton variant="text" height={20} width="60%" />
      </Box>
    );
  }

  // Error state
  if (error || !post) {
    return (
      <Box sx={{ textAlign: 'center', py: 12 }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
          Post not found
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          The article you're looking for doesn't exist or has been removed.
        </Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          startIcon={<ArrowBack />}
        >
          Back to Home
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 768, mx: 'auto', px: { xs: 2, md: 0 } }}>
      {/* Back button */}
      <Button
        component={RouterLink}
        to="/"
        startIcon={<ArrowBack />}
        sx={{ mb: 3, color: 'text.secondary' }}
      >
        Back
      </Button>

      {/* Featured Image */}
      {post.featuredImage && (
        <Box
          sx={{
            borderRadius: '16px',
            overflow: 'hidden',
            mb: 4,
          }}
        >
          <Box
            component="img"
            src={post.featuredImage.url}
            alt={post.title}
            sx={{
              width: '100%',
              height: { xs: 220, md: 400 },
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </Box>
      )}

      {/* Category + Tags */}
      <Stack
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 1,
          mb: 2,
          flexWrap: 'wrap',
        }}
      >
        {post.category && (
          <Chip
            label={post.category.name}
            size="small"
            color="primary"
            sx={{ fontWeight: 600 }}
          />
        )}
        {post.tags?.map((tag) => (
          <Chip
            key={tag._id}
            label={tag.name}
            size="small"
            variant="outlined"
            sx={{ fontWeight: 500 }}
          />
        ))}
      </Stack>

      {/* Title */}
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
          fontWeight: 800,
          mb: 2,
          lineHeight: 1.3,
        }}
      >
        {post.title}
      </Typography>

      {/* Meta: Author, Date, Reading Time, Views */}
      <Stack
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 2,
          mb: 4,
          flexWrap: 'wrap',
        }}
      >
        {post.author && (
          <Stack
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Avatar
              src={post.author.avatar}
              alt={post.author.displayName}
              sx={{ width: 40, height: 40 }}
            >
              {post.author.displayName?.charAt(0)}
            </Avatar>
            <Typography variant="body2" sx={{fontWeight:600}}>
              {post.author.displayName}
            </Typography>
          </Stack>
        )}

        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {formatDate(post.createdAt)}
          </Typography>
        </Stack>

        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {post.readingTime} min read
          </Typography>
        </Stack>

        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Visibility sx={{ fontSize: 14, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {post.viewCount} views
          </Typography>
        </Stack>
      </Stack>

      <Divider sx={{ mb: 4 }} />

      {/* Content */}
      <Box sx={{ mb: 6 }}>
        <MarkdownViewer content={post.content} />
      </Box>

      <Divider sx={{ mb: 4 }} />

      {/* Bottom: Tags + Share */}
      <Stack
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 1,
            flexWrap: 'wrap',
          }}
        >
          <Typography variant="body2" sx ={{color:"text.secondary", fontWeight:600}}>
            Tags:
          </Typography>
          {post.tags?.length > 0 ? (
            post.tags.map((tag) => (
              <Chip key={tag._id} label={tag.name} size="small" variant="outlined" />
            ))
          ) : (
            <Typography variant="body2" color="text.secondary">
              No tags
            </Typography>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

export default BlogPage;