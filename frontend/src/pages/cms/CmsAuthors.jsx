import { useState, useEffect } from "react";
import api from "../../api";

function CmsAuthors() {
    const [authors, setAuthors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAuthors();
    }, []);

    const fetchAuthors = async () => {
        try {
            const res = await api.get("api/cms/authors/");
            setAuthors(res.data);
        } catch (err) {
            alert("Failed to load authors.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (id, field, value) => {
        setAuthors((prev) =>
            prev.map((a) => (a.id === id ? { ...a, [field]: value } : a))
        );
    };

    const handleSave = async (author) => {
        try {
            await api.put(`api/cms/authors/${author.id}/`, {
                firstname: author.firstname,
                lastname: author.lastname,
                bio: author.bio,
                birth_date: author.birth_date || null,
                user: author.user,
            });
        } catch (err) {
            alert("Failed to save author.");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this author?")) return;
        try {
            await api.delete(`api/cms/authors/${id}/`);
            setAuthors((prev) => prev.filter((a) => a.id !== id));
        } catch (err) {
            alert("Failed to delete author.");
        }
    };

    if (loading) return <p className="cms-loading">Loading...</p>;

    return (
        <table className="cms-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Bio</th>
                    <th>Birth Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {authors.map((author) => (
                    <tr key={author.id}>
                        <td style={{ color: "#a89bc4" }}>{author.id}</td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={author.firstname}
                                onChange={(e) =>
                                    handleChange(author.id, "firstname", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={author.lastname}
                                onChange={(e) =>
                                    handleChange(author.id, "lastname", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={author.bio}
                                onChange={(e) =>
                                    handleChange(author.id, "bio", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                type="date"
                                value={author.birth_date || ""}
                                onChange={(e) =>
                                    handleChange(author.id, "birth_date", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <div className="cms-actions">
                                <button
                                    className="cms-save-btn"
                                    onClick={() => handleSave(author)}
                                >
                                    Save
                                </button>
                                <button
                                    className="cms-delete-btn"
                                    onClick={() => handleDelete(author.id)}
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

export default CmsAuthors;
