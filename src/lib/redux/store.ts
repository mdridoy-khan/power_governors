import { configureStore } from '@reduxjs/toolkit';
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import persistReducer from 'redux-persist/es/persistReducer';
import persistStore from 'redux-persist/es/persistStore';
import storage from "redux-persist/lib/storage";
import { authSlice } from './features/auth-slice';
import { ticketsSlice } from './features/titcketsSlice';

const authConfig = {
    key: 'auth',
    storage,
}

const authPersistReducer = persistReducer(authConfig, authSlice.reducer);
export const store = configureStore({
    reducer: {
        auth: authPersistReducer,
        tickets: ticketsSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
})

const persistor = persistStore(store)
export { persistor };

export type RootState = ReturnType<typeof store.getState>;