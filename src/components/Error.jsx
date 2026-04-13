import React from 'react'
import { Link } from 'react-router'

const Error = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
            {/* 404 Header Text */}
            <h1 className="text-9xl font-extrabold text-lime-600 tracking-widest">
                404
            </h1>

            {/* GIF/Image Container */}
            <div className="relative w-full max-w-lg h-64 md:h-80 my-4">
                <img
                    src="../../src/assets/not-found.gif" // Apnar GIF file er path ekhane diben
                    alt="Page Not Found Animation"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            {/* Message Section */}
            <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold text-lime-600">
                    Look Like you're lost
                </h2>
                <p className="text-gray-500 text-lg md:text-xl">
                    the page you are looking for not available
                </p>
            </div>

            {/* Go To Home Button */}
            <div className="mt-10">
                <Link
                    to="/"
                    className="btn bg-lime-600 hover:bg-lime-900 text-white border-none px-10 py-3 rounded-md text-lg transition-all duration-300"
                >
                    Go To Home
                </Link>
            </div>
        </div>
    )
}

export default Error
