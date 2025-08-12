import { configureStore } from '@reduxjs/toolkit';
import generalReducer from './slices/slice';

export const store = configureStore({
    reducer: {
        general: generalReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});


export default store;