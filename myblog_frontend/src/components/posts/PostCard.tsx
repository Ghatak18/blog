import { Card, CardContent, CardMedia, Typography, Chip, Stack } from '@mui/material';
import { AccessTime, Visibility } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import type { PostPreview } from '../../types';

interface PostCardProps {
  post: PostPreview;
}

const PostCard = ({ post }: PostCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Card
      component={RouterLink}
      to={`/blog/${post.slug}`}
      sx={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        cursor: 'pointer',
      }}
    >
      {post.featuredImage && (
        <CardMedia
          component="img"
          height="200"
          image={post.featuredImage.url}
          alt={post.title}
          sx={{ objectFit: 'cover' }}
        />
      )}

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {post.category && (
          <Chip
            label={post.category.name}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ alignSelf: 'flex-start', fontWeight: 600 }}
          />
        )}

        <Typography
          variant="h3"
          sx={{
            fontSize: { xs: '1.1rem', sm: '1.25rem' },
            fontWeight: 700,
            color: 'text.primary',
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {post.title}
        </Typography>

        {post.excerpt && (
          <Typography
            variant="body2"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              flexGrow: 1,
            }}
          >
            {post.excerpt}
          </Typography>
        )}

        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 2,
            mt: 'auto',
            pt: 1,
          }}
        >
          <Stack
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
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
            <Typography variant="caption" color="text.secondary">
              {post.viewCount}
            </Typography>
          </Stack>

          <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
            {formatDate(post.createdAt)}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default PostCard;