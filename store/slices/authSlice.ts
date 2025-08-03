import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "@/lib/axios";

interface User {
    email: string;
    isStaff: boolean;
}

interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false,
};

// Thunk for login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (
        { email, password }: { email: string; password: string },
        thunkAPI
    ) => {
        try {
            const res = await axios.post("", {
                query: `
                    mutation {
                        tokenCreate(email: "${email}", password: "${password}") {
                            token
                            user {
                                email
                                isStaff
                            }
                            errors {
                                field
                                message
                            }
                        }
                    }
                `,
            });

            const data = res.data.data.tokenCreate;
            if (data.errors.length > 0) {
                return thunkAPI.rejectWithValue(data.errors[0].message);
            }

            if (typeof window !== "undefined") {
                localStorage.setItem("user", JSON.stringify(data.user));
                localStorage.setItem("token", data.token);
            }

            return {
                user: data.user,
            };
        } catch (error: unknown) {
            return thunkAPI.rejectWithValue(error);
        }
    }
);

// Thunk for hydration
export const hydrateAuth = createAsyncThunk(
    "auth/hydrateAuth",
    async (_, thunkAPI) => {
        if (typeof window !== "undefined") {
            const storedUser = localStorage.getItem("user");
            if (storedUser) {
                return {
                    user: JSON.parse(storedUser),
                };
            }
        }
        return { user: null };
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;
            state.loading = false;

            if (typeof window !== "undefined") {
                localStorage.removeItem("user");
                localStorage.removeItem("token");
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.isAuthenticated = false;
            })
            .addCase(hydrateAuth.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.isAuthenticated = !!action.payload.user;
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
