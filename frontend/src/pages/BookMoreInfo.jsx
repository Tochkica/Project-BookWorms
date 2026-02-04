import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import "../styles/BookDetail.css";

function BookMoreInfo() {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [bookData, setBookData] = useState(null);
    const [workData, setWorkData] = useState(null);
    const [authorData, setAuthorData] = useState(null);
    const [authorPhotoUrl, setAuthorPhotoUrl] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        api.get(`api/books/${id}/`)
            .then((res) => {
                const isbn13 = res.data.isbn13;
                if (!isbn13) {
                    setError("No ISBN available for this book.");
                    setLoading(false);
                    return;
                }
                return fetch(`https://openlibrary.org/isbn/${isbn13}.json`)
                    .then((r) => r.json());
            })
            .then((isbnData) => {
                if (!isbnData) return;
                setBookData(isbnData);

                const workKey = isbnData.works?.[0]?.key;
                const authorKey = isbnData.authors?.[0]?.key;

                const workId = workKey ? workKey.split("/").pop() : null;
                const authorId = authorKey ? authorKey.split("/").pop() : null;

                const promises = [];

                if (workId) {
                    promises.push(
                        fetch(`https://openlibrary.org/works/${workId}.json`)
                            .then((r) => r.json())
                            .then((data) => setWorkData(data))
                            .catch(() => null)
                    );
                }

                if (authorId) {
                    promises.push(
                        fetch(`https://openlibrary.org/authors/${authorId}.json`)
                            .then((r) => r.json())
                            .then((data) => {
                                setAuthorData(data);
                                const photoId = data.photos?.[0];
                                if (photoId && photoId !== -1) {
                                    setAuthorPhotoUrl(
                                        `https://covers.openlibrary.org/a/id/${photoId}-M.jpg`
                                    );
                                }
                            })
                            .catch(() => null)
                    );
                }

                return Promise.all(promises);
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to load additional book information.");
            })
            .finally(() => setLoading(false));
    }, [id]);

    const extractText = (field) => {
        if (!field) return null;
        if (typeof field === "string") return field;
        if (typeof field === "object" && field.value) return field.value;
        return null;
    };

    if (loading) {
        return (
            <div className="book-page">
                <p className="book-loading">Loading...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="book-page">
                <Link to={`/books/${id}`} className="book-back">&larr; Back to book</Link>
                <p className="book-loading">{error}</p>
            </div>
        );
    }

    const description = extractText(workData?.description);
    const bio = extractText(authorData?.bio);

    return (
        <div className="book-page">
            <Link to={`/books/${id}`} className="book-back">&larr; Back to book</Link>
            <div className="book-layout">
                <div className="more-info-section">
                    <h2 className="more-info-heading">Book Details</h2>

                    {bookData?.title && (
                        <div className="more-info-field">
                            <span className="more-info-label">Title</span>
                            <span className="more-info-value">{bookData.title}</span>
                        </div>
                    )}
                    {bookData?.publish_date && (
                        <div className="more-info-field">
                            <span className="more-info-label">Published</span>
                            <span className="more-info-value">{bookData.publish_date}</span>
                        </div>
                    )}
                    {bookData?.publishers && bookData.publishers.length > 0 && (
                        <div className="more-info-field">
                            <span className="more-info-label">Publishers</span>
                            <span className="more-info-value">{bookData.publishers.join(", ")}</span>
                        </div>
                    )}
                    {bookData?.number_of_pages && (
                        <div className="more-info-field">
                            <span className="more-info-label">Pages</span>
                            <span className="more-info-value">{bookData.number_of_pages}</span>
                        </div>
                    )}

                    {description && (
                        <div className="more-info-block">
                            <span className="more-info-label">Description</span>
                            <p className="more-info-text">{description}</p>
                        </div>
                    )}

                    {workData?.links && workData.links.length > 0 && (
                        <div className="more-info-block">
                            <span className="more-info-label">Links</span>
                            <ul className="more-info-links">
                                {workData.links.map((link, i) => (
                                    <li key={i}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="more-info-link"
                                        >
                                            {link.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className="more-info-section">
                    <h2 className="more-info-heading">Author</h2>

                    {authorPhotoUrl && (
                        <div className="more-info-author-photo-wrap">
                            <img
                                src={authorPhotoUrl}
                                alt={authorData?.personal_name || "Author"}
                                className="more-info-author-photo"
                            />
                        </div>
                    )}

                    {authorData?.fuller_name && (
                        <div className="more-info-field">
                            <span className="more-info-label">Full Name</span>
                            <span className="more-info-value">{authorData.fuller_name}</span>
                        </div>
                    )}
                    {authorData?.personal_name && (
                        <div className="more-info-field">
                            <span className="more-info-label">Personal Name</span>
                            <span className="more-info-value">{authorData.personal_name}</span>
                        </div>
                    )}
                    {authorData?.birth_date && (
                        <div className="more-info-field">
                            <span className="more-info-label">Born</span>
                            <span className="more-info-value">{authorData.birth_date}</span>
                        </div>
                    )}

                    {bio && (
                        <div className="more-info-block">
                            <span className="more-info-label">Biography</span>
                            <p className="more-info-text">{bio}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BookMoreInfo;
