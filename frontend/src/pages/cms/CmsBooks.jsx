import { useState, useEffect } from "react";
import api from "../../api";

function CmsBooks() {
    const [books, setBooks] = useState([]);
    const [allAuthors, setAllAuthors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [booksRes, authorsRes] = await Promise.all([
                api.get("api/cms/books/"),
                api.get("api/cms/authors/"),
            ]);
            setBooks(booksRes.data);
            setAllAuthors(authorsRes.data);
        } catch (err) {
            alert("Failed to load data.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (id, field, value) => {
        setBooks((prev) =>
            prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
        );
    };

    const handleAuthorChange = (bookId, e) => {
        const selected = Array.from(e.target.selectedOptions, (opt) =>
            Number(opt.value)
        );
        handleChange(bookId, "author", selected);
    };

    const handleSave = async (book) => {
        try {
            await api.put(`api/cms/books/${book.id}/`, {
                title: book.title,
                published_date: book.published_date,
                isbn13: book.isbn13,
                author: book.author,
            });
        } catch (err) {
            alert("Failed to save book.");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this book?")) return;
        try {
            await api.delete(`api/cms/books/${id}/`);
            setBooks((prev) => prev.filter((b) => b.id !== id));
        } catch (err) {
            alert("Failed to delete book.");
        }
    };

    if (loading) return <p className="cms-loading">Loading...</p>;

    return (
        <table className="cms-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Authors</th>
                    <th>Published Date</th>
                    <th>ISBN-13</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {books.map((book) => (
                    <tr key={book.id}>
                        <td style={{ color: "#a89bc4" }}>{book.id}</td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={book.title}
                                onChange={(e) =>
                                    handleChange(book.id, "title", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <select
                                className="cms-table-select"
                                multiple
                                value={book.author.map(String)}
                                onChange={(e) => handleAuthorChange(book.id, e)}
                            >
                                {allAuthors.map((a) => (
                                    <option key={a.id} value={a.id}>
                                        {a.firstname} {a.lastname}
                                    </option>
                                ))}
                            </select>
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                type="date"
                                value={book.published_date}
                                onChange={(e) =>
                                    handleChange(book.id, "published_date", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={book.isbn13}
                                onChange={(e) =>
                                    handleChange(book.id, "isbn13", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <div className="cms-actions">
                                <button
                                    className="cms-save-btn"
                                    onClick={() => handleSave(book)}
                                >
                                    Save
                                </button>
                                <button
                                    className="cms-delete-btn"
                                    onClick={() => handleDelete(book.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default CmsBooks;
