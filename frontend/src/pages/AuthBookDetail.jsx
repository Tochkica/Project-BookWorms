import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import BookCover from "../components/BookCover";
import "../styles/BookDetail.css";

function AuthBookDetail() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [rating, setRating] = useState(5);
    const [submitting, setSubmitting] = useState(false);
    const [bookStatus, setBookStatus] = useState(null);

    const fetchBook = () => {
        api.get(`api/books/${id}/`)
            .then((res) => setBook(res.data))
            .catch((err) => console.error(err));
    };

    const fetchBookStatus = () => {
        api.get("api/user-books/")
            .then((res) => {
                const entry = res.data.find((ub) => ub.book.id === parseInt(id));
                setBookStatus(entry ? entry.status : null);
            })
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        fetchBook();
        fetchBookStatus();
    }, [id]);

    const handleStatusClick = (statusValue) => {
        if (bookStatus === statusValue) {
            api.delete(`api/user-books/delete/${id}/`)
                .then(() => setBookStatus(null))
                .catch((err) => console.error(err));
        } else {
            api.post("api/user-books/", { book_id: parseInt(id), status: statusValue })
                .then((res) => setBookStatus(res.data.status))
                .catch((err) => console.error(err));
        }
    };

    const handleSubmitReview = (e) => {
        e.preventDefault();
        setSubmitting(true);
        api.post("api/reviews/", { title, content, rating, book: id })
            .then(() => {
                setTitle("");
                setContent("");
                setRating(5);
                fetchBook();
            })
            .catch((err) => alert("Failed to submit review. You may have already reviewed this book."))
            .finally(() => setSubmitting(false));
    };

    if (!book) {
        return (
            <div className="book-page">
                <p className="book-loading">Loading...</p>
            </div>
        );
    }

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
                    <div className="book-status-buttons">
                        <button
                            className={`book-status-btn ${bookStatus === "WANT" ? "active" : ""}`}
                            onClick={() => handleStatusClick("WANT")}
                        >
                            Reading List
                        </button>
                        <button
                            className={`book-status-btn ${bookStatus === "CURRENT" ? "active" : ""}`}
                            onClick={() => handleStatusClick("CURRENT")}
                        >
                            Currently Reading
                        </button>
                        <button
                            className={`book-status-btn ${bookStatus === "READ" ? "active" : ""}`}
                            onClick={() => handleStatusClick("READ")}
                        >
                            Book Read
                        </button>
                    </div>
                    <Link to={`/books/${id}/more-info`} className="book-more-info-btn">
                        More info
                    </Link>
                </div>

                <div className="book-reviews">
                    <h2 className="book-reviews-title">Reviews</h2>

                    <form className="book-review-form" onSubmit={handleSubmitReview}>
                        <h3 className="book-review-form-title">Write a Review</h3>
                        <input
                            type="text"
                            className="book-review-form-input"
                            placeholder="Review title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <textarea
                            className="book-review-form-textarea"
                            placeholder="Write your review..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                        <div className="book-review-form-rating">
                            <label className="book-review-form-label">Rating:</label>
                            <div className="book-review-form-stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <span
                                        key={star}
                                        className={`book-review-star ${star <= rating ? "active" : ""}`}
                                        onClick={() => setRating(star)}
                                    >
                                        {star <= rating ? "\u2605" : "\u2606"}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="book-review-form-submit"
                            disabled={submitting}
                        >
                            {submitting ? "Submitting..." : "Submit Review"}
                        </button>
                    </form>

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
                        <p className="book-no-reviews">No reviews yet. Be the first to review!</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AuthBookDetail;
