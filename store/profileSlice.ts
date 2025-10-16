
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Profile, ProfileState } from '../types';
import { profileApi } from '../services/profileApi';

const initialState: ProfileState = {
  profile: null,
  status: 'idle',
  error: null,
};

// Async Thunks
export const fetchProfile = createAsyncThunk('profile/fetchProfile', async (_, { rejectWithValue }) => {
  try {
     // First, check local storage synchronously. If it's there, we can potentially avoid an API call.
    const storedProfile = localStorage.getItem('userProfile');
    if (storedProfile) {
      return JSON.parse(storedProfile) as Profile;
    }
    // If not in local storage, fetch from the "API"
    const response = await profileApi.getProfile();
    return response;
  } catch (error) {
    if (error instanceof Error) {
        return rejectWithValue(error.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});

export const saveProfile = createAsyncThunk('profile/saveProfile', async (profile: Profile, { rejectWithValue }) => {
  try {
    const response = await profileApi.saveProfile(profile);
    return response;
  } catch (error) {
     if (error instanceof Error) {
        return rejectWithValue(error.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});

export const deleteProfile = createAsyncThunk('profile/deleteProfile', async () => {
  await profileApi.deleteProfile();
  return null;
});

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(fetchProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProfile.fulfilled, (state, action: PayloadAction<Profile>) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        state.profile = null;
      })
      // Save Profile
      .addCase(saveProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(saveProfile.fulfilled, (state, action: PayloadAction<Profile>) => {
        state.status = 'succeeded';
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(saveProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      // Delete Profile
      .addCase(deleteProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteProfile.fulfilled, (state) => {
        state.status = 'succeeded';
        state.profile = null;
        state.error = null;
      });
  },
});

export const { clearError } = profileSlice.actions;
export default profileSlice.reducer;
