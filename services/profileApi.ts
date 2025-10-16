
import { Profile } from '../types';

const API_DELAY = 500;
const LOCAL_STORAGE_KEY = 'userProfile';

// Mock API using localStorage
export const profileApi = {
  getProfile: (): Promise<Profile> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const storedProfile = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (storedProfile) {
            resolve(JSON.parse(storedProfile));
          } else {
            // Simulate a 404 Not Found error
            reject(new Error('Profile not found.'));
          }
        } catch (error) {
          reject(new Error('Failed to parse profile data.'));
        }
      }, API_DELAY);
    });
  },

  saveProfile: (profile: Profile): Promise<Profile> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          // Basic validation simulation
          if (!profile.name || profile.name.length < 3) {
            return reject(new Error('Name must be at least 3 characters long.'));
          }
          if (!profile.email || !/^\S+@\S+\.\S+$/.test(profile.email)) {
             return reject(new Error('Please enter a valid email address.'));
          }
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
          resolve(profile);
        } catch (error) {
          reject(new Error('Failed to save profile.'));
        }
      }, API_DELAY);
    });
  },

  deleteProfile: (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        resolve();
      }, API_DELAY);
    });
  },
};
