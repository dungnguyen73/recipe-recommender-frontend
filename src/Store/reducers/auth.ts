import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Config } from "@/Config";

interface User {
    access_token: string;
    user: {
        _id: string,
        name: string,
        email: string,
        favorites: number[]
    }
}

const initialState = {
    userData: null as User | null,
    isLoading: false,
    isSuccess: false,
    isError: false,
};

export const login = createAsyncThunk('login', async (params: { email: string; password: string; }, thunkApi) => {
    try {
        const response = await fetch(`${Config.API_URL}auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params),
        });
        return response.json();
    }
    catch (error) {
        return thunkApi.rejectWithValue(error);
    }
});

export const register = createAsyncThunk('register', async (params: { name: string; email: string; password: string; }, thunkApi) => {
    try {
        const response = await fetch(`${Config.API_URL}auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params),
        });
        return response.json();           
    }
    catch (error) {
        return thunkApi.rejectWithValue(error);
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.userData = null;
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
        },
        setUserData: (state, action: PayloadAction<User>) => {
            state.userData = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(login.pending, (state) => {
            state.isLoading = true;
            state.isSuccess = false;
            state.isError = false;
        })
        builder.addCase(login.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = action.payload.statusCode == null;
            state.isError = !state.isSuccess;
            state.userData = action.payload;
        })
        builder.addCase(login.rejected, (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = true;
        })
        builder.addCase(register.pending, (state) => {
            state.isLoading = true;
            state.isSuccess = false;
            state.isError = false;
        })
        builder.addCase(register.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = action.payload.statusCode == null;
            state.isError = !state.isSuccess;
            state.userData = action.payload;
        })
        builder.addCase(register.rejected, (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = true;
        })
    }
});

export const { logout, setUserData } = authSlice.actions;
export const authReducers = authSlice.reducer;