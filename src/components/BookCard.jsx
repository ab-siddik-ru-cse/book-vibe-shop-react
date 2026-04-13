import { Link } from "react-router";

const BookCard = ({ book }) => {
    // bookId ta ke destructure kore nilam
    const { bookId, bookName, author, image, rating, category, tags } = book;

    return (
        // Link wrapper add kora holo dynamic id shoho
        <Link to={`/books/bookdetails/${bookId}`}>
            <div className="card w-full h-full bg-base-100 border border-gray-200 p-6 rounded-2xl hover:shadow-xl transition duration-300 cursor-pointer">
                {/* Book Image Section */}
                <figure className="bg-gray-100 rounded-2xl py-8 mb-6">
                    <img
                        src={image}
                        alt={bookName}
                        className="h-40 object-contain shadow-md"
                    />
                </figure>

                {/* Tags Section */}
                <div className="flex gap-3 mb-4">
                    {tags.map((tag, index) => (
                        <span
                            key={index}
                            className="text-lime-600 bg-lime-50 px-3 py-1 rounded-full text-sm font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Book Info */}
                <div className="grow">
                    <h2 className="text-2xl font-bold font-serif mb-2">{bookName}</h2>
                    <p className="text-gray-600 font-medium mb-4">By : {author}</p>
                </div>

                <div className="divider divider-vertical opacity-50 border-dashed"></div>

                {/* Footer Info */}
                <div className="flex justify-between items-center text-gray-600 font-medium mt-2">
                    <span>{category}</span>
                    <div className="flex items-center gap-2">
                        <span>{rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;