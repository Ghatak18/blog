import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Skeleton } from '@mui/material';
import api from '../api/client';
import PostEditor from '../components/posts/PostEditor';
import type { Post } from '../types';

const AdminPostEdit = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (id) {
      const fetchPost = async () => {
        try {
          const res = await api.get(`/admin/posts/${id}`);
          setPost(res.data.data);
        } catch (err) {
          console.error('Failed to fetch post:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [id]);

  if (loading) {
    return (
      <Box>
        <Skeleton variant="text" height={60} width="50%" />
        <Skeleton variant="rounded" height={500} />
      </Box>
    );
  }

  return <PostEditor post={post} isAdmin />;
};

export default AdminPostEdit;