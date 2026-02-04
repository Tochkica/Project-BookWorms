import { useState } from "react";
import "../styles/BookCover.css";

function BookCover({ isbn13, title, className = "" }) {
    const [useFallback, setUseFallback] = useState(false);

    const showImage = isbn13 && !useFallback;

    return (
        <div className={`book-cover-component ${className}`}>
            {showImage ? (
                <img
                    src={`https://covers.openlibrary.org/b/isbn/${isbn13}-M.jpg`}
                    alt={title}
                    className="book-cover-img"
                    onError={() => setUseFallback(true)}
                    onLoad={(e) => {
                        if (e.target.naturalWidth <= 1) setUseFallback(true);
                    }}
                />
            ) : (
                <span className="book-cover-fallback-title">{title}</span>
            )}
        </div>
    );
}

export default BookCover;
