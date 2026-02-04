import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api";

function CmsUserForm() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        first_name: "",
        last_name: "",
    });

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("api/cms/users/", form);
            navigate("/cms/users");
        } catch (err) {
            alert("Failed to create user.");
        }
    };

    return (
        <>
            <Link to="/cms/users" className="cms-back-link">
                &larr; Back to Users
            </Link>
            <form className="cms-form" onSubmit={handleSubmit}>
                <div className="cms-form-field">
                    <label className="cms-form-label">Username</label>
                    <input
                        className="cms-form-input"
                        value={form.username}
                        onChange={(e) => handleChange("username", e.target.value)}
                        required
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Email</label>
                    <input
                        className="cms-form-input"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Password</label>
                    <input
                        className="cms-form-input"
                        type="password"
                        value={form.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        required
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">First Name</label>
                    <input
                        className="cms-form-input"
                        value={form.first_name}
                        onChange={(e) => handleChange("first_name", e.target.value)}
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Last Name</label>
                    <input
                        className="cms-form-input"
                        value={form.last_name}
                        onChange={(e) => handleChange("last_name", e.target.value)}
                    />
                </div>
                <button type="submit" className="cms-form-submit">
                    Create User
                </button>
            </form>
        </>
    );
}

export default CmsUserForm;
