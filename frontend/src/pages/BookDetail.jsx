import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import BookCover from "../components/BookCover";
import "../styles/BookDetail.css";

function BookDetail() {
    const { id } = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        api.get(`api/books/${id}/`)
            .then((res) => setBook(res.data))
            .catch((err) => console.error(err));
    }, [id]);

    if (!book) {
        return (
            <div className="book-page">
                <p className="book-loading">Loading...</p>
            </div>
        );
    }

    const getAuthorNames = (authors) => {
        if (!authors || authors.length === 0) return "Unknown Author";
        return authors.map((a) => `${a.firstname} ${a.lastname}`).join(", ");
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) =>
            i < rating ? "\u2605" : "\u2606"
        ).join("");
    };

    return (
        <div className="book-page">
            <Link to="/" className="book-back">&larr; Back</Link>
            <div className="book-layout">
                <div className="book-detail-info">
                    <BookCover isbn13={book.isbn13} title={book.title} className="book-cover-lg" />
                    <h1 className="book-detail-title">{book.title}</h1>
                    <p className="book-detail-authors">
                        {book.author && book.author.map((a, i) => (
                            <span key={a.id}>
                                <Link to={`/authors/${a.id}`} className="book-author-link">
                                    {a.firstname} {a.lastname}
                                </Link>
                                {i < book.author.length - 1 && ", "}
                            </span>
                        ))}
                    </p>
                    <p className="book-detail-date">
                        Published: {new Date(book.published_date).toLocaleDateString("en-UK")}
                    </p>
                </div>

                <div className="book-reviews">
                    <h2 className="book-reviews-title">Reviews</h2>
                    {book.reviews && book.reviews.length > 0 ? (
                        <div className="book-reviews-list">
                            {book.reviews.map((review) => (
                                <div className="book-review-card" key={review.id}>
                                    <div className="book-review-header">
                                        <span className="book-review-author">{review.author}</span>
                                        <span className="book-review-stars">{renderStars(review.rating)}</span>
                                    </div>
                                    <p className="book-review-title">{review.title}</p>
                                    <p className="book-review-content">{review.content}</p>
                                    <p className="book-review-date">
                                        {new Date(review.created_at).toLocaleDateString("en-UK")}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="book-no-reviews">No reviews yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BookDetail;
