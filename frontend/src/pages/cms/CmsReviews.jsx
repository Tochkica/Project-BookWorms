import { useState, useEffect } from "react";
import api from "../../api";

function CmsReviews() {
    const [books, setBooks] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [booksRes, reviewsRes] = await Promise.all([
                api.get("api/cms/books/"),
                api.get("api/cms/review/"),
            ]);
            setBooks(booksRes.data);
            setReviews(reviewsRes.data);
        } catch (err) {
            alert("Failed to load data.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (id, field, value) => {
        setReviews((prev) =>
            prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
        );
    };

    const handleSave = async (review) => {
        try {
            await api.put(`api/cms/review/${review.id}/`, {
                title: review.title,
                content: review.content,
                rating: review.rating,
                author: review.author,
                book: review.book,
            });
        } catch (err) {
            alert("Failed to save review.");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this review?")) return;
        try {
            await api.delete(`api/cms/review/${id}/`);
            setReviews((prev) => prev.filter((r) => r.id !== id));
        } catch (err) {
            alert("Failed to delete review.");
        }
    };

    if (loading) return <p className="cms-loading">Loading...</p>;

    const filteredReviews = selectedBook
        ? reviews.filter((r) => r.book === selectedBook.id)
        : [];

    if (!selectedBook) {
        return (
            <div className="cms-book-list">
                {books.map((book) => {
                    const count = reviews.filter((r) => r.book === book.id).length;
                    return (
                        <button
                            key={book.id}
                            className="cms-book-list-item"
                            onClick={() => setSelectedBook(book)}
                        >
                            <span className="cms-book-list-title">{book.title}</span>
                            <span className="cms-book-list-count">
                                {count} {count === 1 ? "review" : "reviews"}
                            </span>
                        </button>
                    );
                })}
                {books.length === 0 && (
                    <p className="cms-placeholder">No books found.</p>
                )}
            </div>
        );
    }

    return (
        <>
            <button
                className="cms-back-link"
                onClick={() => setSelectedBook(null)}
                style={{ background: "none", border: "none", cursor: "pointer" }}
            >
                &larr; Back to book list
            </button>
            <h3 style={{ color: "#c8f7c5", margin: "0 0 16px", fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                {selectedBook.title}
            </h3>
            {filteredReviews.length === 0 ? (
                <p className="cms-placeholder">No reviews for this book.</p>
            ) : (
                <table className="cms-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Content</th>
                            <th>Rating</th>
                            <th>Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredReviews.map((review) => (
                            <tr key={review.id}>
                                <td style={{ color: "#a89bc4" }}>{review.id}</td>
                                <td>
                                    <input
                                        className="cms-table-input"
                                        value={review.title}
                                        onChange={(e) =>
                                            handleChange(review.id, "title", e.target.value)
                                        }
                                    />
                                </td>
                                <td>
                                    <input
                                        className="cms-table-input"
                                        value={review.content}
                                        onChange={(e) =>
                                            handleChange(review.id, "content", e.target.value)
                                        }
                                    />
                                </td>
                                <td>
                                    <input
                                        className="cms-table-input"
                                        type="number"
                                        min="1"
                                        max="5"
                                        value={review.rating}
                                        onChange={(e) =>
                                            handleChange(review.id, "rating", e.target.value)
                                        }
                                    />
                                </td>
                                <td style={{ color: "#a89bc4", whiteSpace: "nowrap" }}>
                                    {new Date(review.created_at).toLocaleDateString()}
                                </td>
                                <td>
                                    <div className="cms-actions">
                                        <button
                                            className="cms-save-btn"
                                            onClick={() => handleSave(review)}
                                        >
                                            Save
                                        </button>
                                        <button
                                            className="cms-delete-btn"
                                            onClick={() => handleDelete(review.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}

export default CmsReviews;
