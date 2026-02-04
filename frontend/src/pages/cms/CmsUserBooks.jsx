import { useState, useEffect } from "react";
import api from "../../api";

const STATUS_GROUPS = [
    { key: "READ", label: "Books Read" },
    { key: "WANT", label: "Reading List" },
    { key: "CURRENT", label: "Currently Reading" },
];

function CmsUserBooks() {
    const [users, setUsers] = useState([]);
    const [userBooks, setUserBooks] = useState([]);
    const [books, setBooks] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [usersRes, userBooksRes, booksRes] = await Promise.all([
                api.get("api/cms/users/"),
                api.get("api/cms/userbook/"),
                api.get("api/cms/books/"),
            ]);
            setUsers(usersRes.data);
            setUserBooks(userBooksRes.data);
            setBooks(booksRes.data);
        } catch (err) {
            alert("Failed to load data.");
        } finally {
            setLoading(false);
        }
    };

    const bookTitle = (bookId) => {
        const book = books.find((b) => b.id === bookId);
        return book ? book.title : `Book #${bookId}`;
    };

    const handleChange = (id, field, value) => {
        setUserBooks((prev) =>
            prev.map((ub) => (ub.id === id ? { ...ub, [field]: value } : ub))
        );
    };

    const handleSave = async (entry) => {
        try {
            await api.put(`api/cms/userbook/${entry.id}/`, {
                user: entry.user,
                book: entry.book,
                status: entry.status,
            });
        } catch (err) {
            alert("Failed to save entry.");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Remove this book from the list?")) return;
        try {
            await api.delete(`api/cms/userbook/${id}/`);
            setUserBooks((prev) => prev.filter((ub) => ub.id !== id));
        } catch (err) {
            alert("Failed to delete entry.");
        }
    };

    if (loading) return <p className="cms-loading">Loading...</p>;

    if (!selectedUser) {
        return (
            <div className="cms-book-list">
                {users.map((user) => {
                    const count = userBooks.filter((ub) => ub.user === user.id).length;
                    return (
                        <button
                            key={user.id}
                            className="cms-book-list-item"
                            onClick={() => setSelectedUser(user)}
                        >
                            <span className="cms-book-list-title">
                                {user.username}
                            </span>
                            <span className="cms-book-list-count">
                                {count} {count === 1 ? "book" : "books"}
                            </span>
                        </button>
                    );
                })}
                {users.length === 0 && (
                    <p className="cms-placeholder">No users found.</p>
                )}
            </div>
        );
    }

    const entries = userBooks.filter((ub) => ub.user === selectedUser.id);

    return (
        <>
            <button
                className="cms-back-link"
                onClick={() => setSelectedUser(null)}
                style={{ background: "none", border: "none", cursor: "pointer" }}
            >
                &larr; Back to user list
            </button>
            <h3 style={{ color: "#c8f7c5", margin: "0 0 24px", fontFamily: "Georgia, serif", fontStyle: "italic" }}>
                {selectedUser.username}
            </h3>

            {entries.length === 0 && (
                <p className="cms-placeholder">No books in this user's lists.</p>
            )}

            {STATUS_GROUPS.map((group) => {
                const groupEntries = entries.filter((e) => e.status === group.key);
                if (groupEntries.length === 0) return null;
                return (
                    <div key={group.key} style={{ marginBottom: 32 }}>
                        <h4 className="cms-section-title">{group.label}</h4>
                        <table className="cms-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Book</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {groupEntries.map((entry) => (
                                    <tr key={entry.id}>
                                        <td style={{ color: "#a89bc4" }}>{entry.id}</td>
                                        <td style={{ color: "#e0d6f0" }}>
                                            {bookTitle(entry.book)}
                                        </td>
                                        <td>
                                            <select
                                                className="cms-table-input"
                                                value={entry.status}
                                                onChange={(e) =>
                                                    handleChange(entry.id, "status", e.target.value)
                                                }
                                            >
                                                <option value="WANT">Reading List</option>
                                                <option value="CURRENT">Currently Reading</option>
                                                <option value="READ">Books Read</option>
                                            </select>
                                        </td>
                                        <td>
                                            <div className="cms-actions">
                                                <button
                                                    className="cms-save-btn"
                                                    onClick={() => handleSave(entry)}
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    className="cms-delete-btn"
                                                    onClick={() => handleDelete(entry.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            })}
        </>
    );
}

export default CmsUserBooks;
