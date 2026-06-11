import {configureStore} from '@reduxjs/toolkit';
import authReducer from './authSlice';
import postReducer from './postSlice';
import categoryReducer from './categorySlice';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';

export const store  = configureStore({
    reducer:{
        auth: authReducer,
        posts: postReducer,
        categories: categoryReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;