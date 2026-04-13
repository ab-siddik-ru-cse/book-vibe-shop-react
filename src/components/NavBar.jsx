import React from 'react'
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className="max-w-6xl mx-auto navbar bg-base-100 py-4 flex justify-between items-center border-b border-lime-600">
            <div className=" ">
                <Link to="/" className="text-2xl font-bold font-sans">
                    Book Vibe
                </Link>
            </div>
            <div className="flex-none gap-4">
                <Link to="/" className="btn btn-outline border-lime-600 text-lime-600 font-medium px-6 py-2 rounded-lg hover:bg-lime-600 hover:text-white transition duration-300">
                    Home
                </Link>
                <Link to="/listed-books" className="text-gray-700 font-medium px-4 py-2 hover:text-lime-600 transition duration-300">
                    Listed Books
                </Link>
                <Link to="/progress" className="text-gray-700 font-medium px-4 py-2 hover:text-lime-600 transition duration-300">
                    Progress
                </Link>
            </div>
            <div className='flex gap-5 items-center'>
                <Link to="/sign-in" className="btn bg-lime-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-lime-700 transition duration-300">
                    Sign In
                </Link>
                <Link to="/sign-up" className="btn bg-teal-400 text-white font-medium px-6 py-2 rounded-lg hover:bg-teal-500 transition duration-300">
                    Sign Up
                </Link>
            </div>
        </div>
    );
};

export default Navbar;