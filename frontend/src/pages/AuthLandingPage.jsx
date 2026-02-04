import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import BookCover from "../components/BookCover";
import "../styles/LandingPage.css";

function AuthLandingPage() {
    const [recommendedBooks, setRecommendedBooks] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const carouselRef = useRef(null);
    const searchCarouselRef = useRef(null);
    const navigate = useNavigate();
    const username = localStorage.getItem("username");
    const [user, setUser] = useState(null);

    useEffect(() => {
        api.get("api/recomended-books/")
            .then((res) => setRecommendedBooks(res.data))
            .catch((err) => console.error(err));
        api.get("api/me/")
            .then((res) => setUser(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        setHasSearched(true);
        api.get(`api/recomended-books/?search=${encodeURIComponent(searchQuery)}`)
            .then((res) => setSearchResults(res.data))
            .catch((err) => console.error(err));
    };

    const scroll = (ref, direction) => {
        if (ref.current) {
            const scrollAmount = 300;
            ref.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    const getAuthorNames = (authors) => {
        if (!authors || authors.length === 0) return "Unknown Author";
        return authors.map((a) => `${a.firstname} ${a.lastname}`).join(", ");
    };

    return (
        <div className="landing-page">
            <header className="landing-header">
                <div className="header-content">
                    <h1 className="logo">Book Worms</h1>
                    <p className="tagline">Your reading life, all in one place.</p>
                    <p className="subtitle">Your bookshelf, your community.</p>
                </div>
                <div className="profile-box">
                    <Link to="/profile" className="profile-username">{username}</Link>
                    <Link to="/my-reviews" className="profile-link">My Reviews</Link>
                    <Link to="/my-reading-list" className="profile-link">My Reading List</Link>
                    <Link to="/books-read" className="profile-link">Books Read</Link>
                    <Link to="/currently-reading" className="profile-link">Currently Reading</Link>
                    {user?.is_staff && (
                        <Link to="/cms" className="profile-link admin-link">CMS</Link>
                    )}
                    {user?.is_superuser && (
                        <a href={`${import.meta.env.VITE_API_URL}/admin/`} className="profile-link admin-link">
                            Admin
                        </a>
                    )}
                    <button className="profile-logout" onClick={() => navigate("/logout")}>
                        Logout
                    </button>
                </div>
            </header>

            <form className="search-bar" onSubmit={handleSearch}>
                <span className="search-icon">&#128269;</span>
                <input
                    type="text"
                    placeholder="Search books..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </form>

            {hasSearched && (
                <section className="search-results-section">
                    <div className="section-header">
                        <h2 className="section-title">Search Results</h2>
                        <button className="search-results-close" onClick={() => { setHasSearched(false); setSearchResults([]); }}>&times;</button>
                    </div>
                    <div className="carousel-wrapper">
                        <button className="carousel-arrow left" onClick={() => scroll(searchCarouselRef, "left")}>
                            &#8249;
                        </button>
                        <div className="carousel" ref={searchCarouselRef}>
                            {searchResults.map((book) => (
                                <Link to={`/books/${book.id}`} className="book-card" key={book.id}>
                                    <BookCover isbn13={book.isbn13} title={book.title} className="book-cover-sm" />
                                    <div className="book-info">
                                        <p className="book-title">{book.title}</p>
                                        <p className="book-author">{getAuthorNames(book.author)}</p>
                                    </div>
                                </Link>
                            ))}
                            {searchResults.length === 0 && (
                                <p className="no-books">No books found.</p>
                            )}
                        </div>
                        <button className="carousel-arrow right" onClick={() => scroll(searchCarouselRef, "right")}>
                            &#8250;
                        </button>
                    </div>
                </section>
            )}

            <section className="recommended-section">
                <h2 className="section-title">Recommended books</h2>

                <div className="carousel-wrapper">
                    <button className="carousel-arrow left" onClick={() => scroll(carouselRef, "left")}>
                        &#8249;
                    </button>
                    <div className="carousel" ref={carouselRef}>
                        {recommendedBooks.map((book) => (
                            <Link to={`/books/${book.id}`} className="book-card" key={book.id}>
                                <BookCover isbn13={book.isbn13} title={book.title} className="book-cover-sm" />
                                <div className="book-info">
                                    <p className="book-title">{book.title}</p>
                                    <p className="book-author">{getAuthorNames(book.author)}</p>
                                </div>
                            </Link>
                        ))}
                        {recommendedBooks.length === 0 && (
                            <p className="no-books">No books found.</p>
                        )}
                    </div>
                    <button className="carousel-arrow right" onClick={() => scroll(carouselRef, "right")}>
                        &#8250;
                    </button>
                </div>

            </section>
        </div>
    );
}

export default AuthLandingPage;
