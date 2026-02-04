import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import BookCover from "../components/BookCover";
import "../styles/UserBookList.css";

function UserBookList({ status, title }) {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`api/user-books/?status=${status}`)
            .then((res) => setBooks(res.data))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, [status]);

    return (
        <div className="user-books-page">
            <Link to="/" className="user-books-back">&larr; Back</Link>
            <h2 className="user-books-title">{title}</h2>

            {loading ? (
                <p className="user-books-loading">Loading...</p>
            ) : books.length > 0 ? (
                <div className="user-books-grid">
                    {books.map((entry) => (
                        <Link to={`/books/${entry.book.id}`} className="user-books-card" key={entry.id}>
                            <BookCover isbn13={entry.book.isbn13} title={entry.book.title} className="book-cover-sm" />
                            <div className="user-books-info">
                                <p className="user-books-book-title">{entry.book.title}</p>
                                <p className="user-books-book-date">
                                    {new Date(entry.book.published_date).getFullYear()}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="user-books-empty">No books here yet.</p>
            )}
        </div>
    );
}

export default UserBookList;
