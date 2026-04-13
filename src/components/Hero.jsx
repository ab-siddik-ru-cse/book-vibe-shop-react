import React from 'react'
import { Link } from 'react-router'
import BookList from './BookList';
import Footer from './Footer';


const Hero = () => {
    return (
        <div>


            <div className="max-w-6xl mx-auto hero bg-gray-100 p-12 lg:p-16">
                <div className="hero-content flex-col lg:flex-row-reverse gap-20">
                    <div className="max-w-xs shrink-0">
                        {/* Image component with a specific path for your book cover */}
                        <img
                            src='../../src/assets/hero.png'
                            alt="The Dating Playbook for Men book cover"
                            width={300} // Adjust width as needed
                            height={450} // Adjust height to match the book aspect ratio
                            className="rounded-lg shadow-2xl rotate-3" // Optional: add shadow and slight rotation
                        />
                    </div>
                    <div>
                        <h1 className="text-5xl lg:text-7xl font-bold font-serif leading-tight">
                            Books to freshen up your bookshelf
                        </h1>
                        <Link href="/listed-books" className="btn bg-lime-600 text-white font-medium px-8 py-3 rounded-lg hover:bg-lime-700 transition duration-300 mt-10">
                            View The List
                        </Link>
                    </div>
                </div>
            </div>

            <BookList/>
            <Footer/>
        </div>
    );
};

export default Hero;