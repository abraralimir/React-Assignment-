
import { configureStore, Middleware } from '@reduxjs/toolkit';
import profileReducer from './profileSlice';
import { ProfileState } from '../types';

// Middleware to save profile to localStorage on successful updates
const localStorageMiddleware: Middleware = store => next => action => {
  const result = next(action);
  if (action.type.startsWith('profile/') && action.type.endsWith('/fulfilled')) {
    const state = store.getState() as { profile: ProfileState };
    if (state.profile.profile) {
      try {
        localStorage.setItem('userProfile', JSON.stringify(state.profile.profile));
      } catch (e) {
        console.error("Could not save profile to local storage", e);
      }
    } else {
        localStorage.removeItem('userProfile');
    }
  }
  return result;
};


export const store = configureStore({
  reducer: {
    profile: profileReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(localStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
