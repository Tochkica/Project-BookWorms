import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import BookCover from "../components/BookCover";
import "../styles/AuthorDetail.css";

function AuthorDetail() {
    const { id } = useParams();
    const [author, setAuthor] = useState(null);

    useEffect(() => {
        api.get(`api/authors/${id}/`)
            .then((res) => setAuthor(res.data))
            .catch((err) => console.error(err));
    }, [id]);

    if (!author) {
        return (
            <div className="author-page">
                <p className="author-loading">Loading...</p>
            </div>
        );
    }

    return (
        <div className="author-page">
            <Link to="/" className="author-back">&larr; Back</Link>
            <div className="author-layout">
                <div className="author-info">
                    <h1 className="author-name">
                        {author.firstname} {author.lastname}
                    </h1>
                    {author.birth_date && (
                        <p className="author-birth">
                            Born: {new Date(author.birth_date).toLocaleDateString("en-UK")}
                        </p>
                    )}
                    <p className="author-bio">{author.bio}</p>
                </div>

                <div className="author-books">
                    <h2 className="author-books-title">Books</h2>
                    {author.books && author.books.length > 0 ? (
                        <div className="author-books-list">
                            {author.books.map((book) => (
                                <Link to={`/books/${book.id}`} className="author-book-card" key={book.id}>
                                    <BookCover isbn13={book.isbn13} title={book.title} className="book-cover-sm" />
                                    <div className="author-book-info">
                                        <p className="author-book-title">{book.title}</p>
                                        <p className="author-book-date">
                                            {new Date(book.published_date).getFullYear()}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="author-no-books">No books found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AuthorDetail;
