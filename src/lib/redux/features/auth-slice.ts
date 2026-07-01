import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
}

export interface AuthState {
    user: User | null;
    token: string;
}

const initialState: AuthState = {
    user: null,
    token: "",
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuth: (
            state,
            action: PayloadAction<{ user: User; token: string }>
        ) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        clearAuth: (state) => {
            state.user = null;
            state.token = "";
        },
    },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;