
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full">
        <h1 className="text-9xl font-extrabold text-blue-500 tracking-widest">404</h1>
        <div className="bg-gray-800 text-white px-2 text-sm rounded rotate-12 absolute">
            Page Not Found
        </div>
        <p className="text-xl md:text-2xl text-gray-600 mt-4 mb-8">
            Oops! The page you’re looking for doesn’t exist.
        </p>
        <Link
            to="/"
            className="px-8 py-3 font-semibold rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition duration-300"
        >
            Go Home
        </Link>
    </div>
  );
};

export default NotFoundPage;
