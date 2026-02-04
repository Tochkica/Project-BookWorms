import { useState, useEffect } from "react";
import api from "../../api";

function CmsUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get("api/cms/users/");
            setUsers(res.data);
        } catch (err) {
            alert("Failed to load users.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (id, field, value) => {
        setUsers((prev) =>
            prev.map((u) => (u.id === id ? { ...u, [field]: value } : u))
        );
    };

    const handleSave = async (user) => {
        try {
            await api.put(`api/cms/users/${user.id}/`, {
                username: user.username,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name,
                is_staff: user.is_staff,
            });
        } catch (err) {
            alert("Failed to save user.");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this user?")) return;
        try {
            await api.delete(`api/cms/users/${id}/`);
            setUsers((prev) => prev.filter((u) => u.id !== id));
        } catch (err) {
            alert("Failed to delete user.");
        }
    };

    if (loading) return <p className="cms-loading">Loading...</p>;

    return (
        <table className="cms-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Staff</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td style={{ color: "#a89bc4" }}>{user.id}</td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={user.username}
                                onChange={(e) =>
                                    handleChange(user.id, "username", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={user.email}
                                onChange={(e) =>
                                    handleChange(user.id, "email", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={user.first_name}
                                onChange={(e) =>
                                    handleChange(user.id, "first_name", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                className="cms-table-input"
                                value={user.last_name}
                                onChange={(e) =>
                                    handleChange(user.id, "last_name", e.target.value)
                                }
                            />
                        </td>
                        <td>
                            <input
                                type="checkbox"
                                className="cms-table-checkbox"
                                checked={user.is_staff}
                                onChange={(e) =>
                                    handleChange(user.id, "is_staff", e.target.checked)
                                }
                            />
                        </td>
                        <td>
                            <div className="cms-actions">
                                <button
                                    className="cms-save-btn"
                                    onClick={() => handleSave(user)}
                                >
                                    Save
                                </button>
                                <button
                                    className="cms-delete-btn"
                                    onClick={() => handleDelete(user.id)}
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

export default CmsUsers;
