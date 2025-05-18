import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import AsyncStorage from '@react-native-async-storage/async-storage';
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
    token: null as string | null,
};

export const login = createAsyncThunk('login', async (params: { email: string; password: string; }, thunkApi) => {
    try {
        const response = await fetch(`${Config.API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params),
        });
        const data = await response.json();

        if (data) {
            const userData = {
              userId: data?.user?._id,
              token: data?.access_token,
            };
            
            await AsyncStorage.setItem('userData', JSON.stringify(userData));
            await AsyncStorage.setItem('previous_login_email', params.email || '');
          }
          

        return data;
    }
    catch (error) {
        return thunkApi.rejectWithValue(error);
    }
});

export const register = createAsyncThunk('register', async (params: { name: string; email: string; password: string; }, thunkApi) => {
    try {
        const response = await fetch(`${Config.API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params),
        });
        const data = await response.json();
        
        if (data) {
            const userData = {
              userId: data.user._id,
              token: data.access_token,
            };
            
            await AsyncStorage.setItem('userData', JSON.stringify(userData));
          }

        return data;         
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
            state.token = null // reset token
        },
        setUserData: (state, action: PayloadAction<User>) => {
            state.userData = action.payload;
        },
        setToken: (state, action: PayloadAction<{ token_access: string }>) => {
            state.token = action.payload.token_access;
        },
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
            // Store token to redux
            if (action.payload.access_token) {
                state.token = action.payload.access_token;  
            }
            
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

export const { logout, setUserData,setToken } = authSlice.actions;
export const authReducers = authSlice.reducer;