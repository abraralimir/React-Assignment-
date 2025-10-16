
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { fetchProfile, deleteProfile } from '../store/profileSlice';

const ProfilePage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { profile, status, error } = useSelector((state: RootState) => state.profile);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProfile());
    }
  }, [status, dispatch]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete your profile? This action cannot be undone.')) {
      dispatch(deleteProfile());
    }
  };

  const renderContent = () => {
    if (status === 'loading' && !profile) {
      return <p className="text-center text-gray-500">Loading profile...</p>;
    }

    if (status === 'failed' && !profile) {
      return (
        <div className="text-center bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">No Profile Found</h2>
          <p className="text-gray-500 mb-6">{error || 'Please create a profile to get started.'}</p>
          <button
            onClick={() => navigate('/profile-form')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
          >
            Create Profile
          </button>
        </div>
      );
    }

    if (profile) {
      return (
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-5xl mb-6">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-4xl font-bold text-gray-800">{profile.name}</h2>
            <p className="text-lg text-gray-500 mt-2">{profile.email}</p>
            {profile.age && <p className="text-md text-gray-500 mt-1">Age: {profile.age}</p>}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-center space-x-4">
            <button
              onClick={() => navigate('/profile-form')}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-5 rounded-lg transition duration-300 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
              </svg>
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-5 rounded-lg transition duration-300 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
              </svg>
              Delete
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return <div className="w-full">{renderContent()}</div>;
};

export default ProfilePage;
