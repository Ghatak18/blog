import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import api from '../api/client'
import type { PostPreview, Post, PaginationMeta } from '../types'

interface PostsState {
    posts: PostPreview[];
    currentPost: Post | null;
    meta: PaginationMeta | null;
    loading: boolean;
    error: string| null;
}

const initialState: PostsState = {
    posts: [],
    currentPost: null,
    meta: null,
    loading: false,
    error: null
}

export const fetchPosts  = createAsyncThunk(
    'posts/fetchPosts',
    async(params: {page?: number; limit?: number; search?: string; category?:string; sort?: string}={}) =>{
        const res  = await api.get('/posts',{params});
        return res.data;
    }
);

export const fetchPostBySlug = createAsyncThunk(
    'posts/fetchPostBySlug',
    async (slug: string) =>{
        const res = await api.get(`/posts/${slug}`);
        return res.data.data;
    }
);

const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: (builder) =>{
        builder
            .addCase(fetchPosts.pending,(state)=>{state.loading = true; state.error = null;})
            .addCase(fetchPosts.fulfilled, (state,action) =>{
                state.loading = false;
                state.posts = action.payload.data;
                state.meta = action.payload.meta;
            })
            .addCase(fetchPosts.rejected, (state,action) =>{
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch posts';
            })
            .addCase(fetchPostBySlug.pending,(state)=>{state.loading = true; state.error = null;})
            .addCase(fetchPostBySlug.fulfilled,(state,action)=>{
                state.loading = false;
                state.currentPost = action.payload;
            })
            .addCase(fetchPostBySlug.rejected,(state,action) =>{
                state.loading = false;
                state.error = action.error.message || 'Failed to fetech post';
            })
    }
});

export default postSlice.reducer;