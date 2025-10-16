
export interface Profile {
  name: string;
  email: string;
  age?: number | string; // Allow string for form input
}

export interface ProfileState {
  profile: Profile | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}
