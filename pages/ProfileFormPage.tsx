
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { saveProfile, fetchProfile, clearError } from '../store/profileSlice';
import { Profile } from '../types';
import Spinner from '../components/Spinner';
import Notification from '../components/Notification';

const ProfileFormPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { profile, status, error } = useSelector((state: RootState) => state.profile);

  const [formData, setFormData] = useState<Profile>({ name: '', email: '', age: '' });
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; age?: string }>({});

  useEffect(() => {
    // If profile exists in state, pre-fill the form.
    // If not, try to fetch it (in case of page refresh on edit form).
    if (profile) {
      setFormData({
        name: profile.name,
        email: profile.email,
        age: profile.age || '',
      });
    } else if (status === 'idle') {
        dispatch(fetchProfile());
    }
  }, [profile, status, dispatch]);
  
  // Clear API error when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const validate = (): boolean => {
    const errors: { name?: string; email?: string; age?: string } = {};
    if (!formData.name) {
      errors.name = 'Name is required.';
    } else if (formData.name.length < 3) {
      errors.name = 'Name must be at least 3 characters long.';
    }

    if (!formData.email) {
      errors.email = 'Email is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Email address is invalid.';
    }

    if (formData.age && isNaN(Number(formData.age))) {
      errors.age = 'Age must be a valid number.';
    } else if (formData.age && Number(formData.age) <= 0) {
      errors.age = 'Age must be a positive number.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const profileDataToSave: Profile = {
        ...formData,
        age: formData.age ? Number(formData.age) : undefined,
      };
      const result = await dispatch(saveProfile(profileDataToSave));
      if (saveProfile.fulfilled.match(result)) {
        navigate('/profile');
      }
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {profile ? 'Edit Your Profile' : 'Create Your Profile'}
        </h2>
        <p className="text-center text-gray-500 mb-8">
            Keep your personal details up to date.
        </p>

        {error && (
            <Notification message={error} type="error" onClose={() => dispatch(clearError())} />
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-6">
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${formErrors.name ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-300'}`}
              required
            />
            {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${formErrors.email ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-300'}`}
              required
            />
            {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
          </div>
          <div className="mb-8">
            <label htmlFor="age" className="block text-gray-700 font-medium mb-2">Age (Optional)</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${formErrors.age ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-300'}`}
            />
            {formErrors.age && <p className="text-red-500 text-sm mt-1">{formErrors.age}</p>}
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center disabled:bg-blue-300"
          >
            {status === 'loading' ? <Spinner /> : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileFormPage;
