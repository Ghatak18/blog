import api from '../api/client';
import type {User} from '../types';
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token'),
    loading: false,
     error: null,
}

export const login = createAsyncThunk(
    'auth/login',
    async(credentials: {email: string; password: string}) =>{
        const res = await api.post('/auth/login',credentials);
        return res.data.data;
    }
);

export const register = createAsyncThunk(
    'auth/register',
    async(data: {username: string; email: string; password: string; displayName: string})=>{
        const res = await api.post('/auth/register', data);
        return res.data.data;
    }
);

const authSlice = createSlice({
    name : 'auth',
    initialState,
    reducers:{
        logout(state){
            state.user = null;
            state.token = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
    },
    extraReducers: (builder) =>{
        builder 
            .addCase(login.pending, (state)=>{state.loading = true; state.error = null;})
            .addCase(login.fulfilled, (state,action) =>{
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                localStorage.setItem('token',action.payload.token);
                localStorage.setItem('user',JSON.stringify(action.payload.token));
            })
            .addCase(login.rejected,(state,action) =>{
                state.loading = false;
                state.error = action.error.message || 'Login failed';
            })
            .addCase(register.pending,(state)=>{state.loading = true; state.error = null;})
            .addCase(register.fulfilled, (state,action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                localStorage.setItem('token', action.payload.token);
                localStorage.setItem('user', JSON.stringify(action.payload.user));
            })
            .addCase(register.rejected,(state,action) => {
                state.loading = false;
                state.error = action.error.message || 'Registration failed'
            });
    }
});

export const {logout} = authSlice.actions;
export default authSlice.reducer;