import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api";

function CmsAuthorForm() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        firstname: "",
        lastname: "",
        bio: "",
        birth_date: "",
    });

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("api/cms/authors/", {
                ...form,
                birth_date: form.birth_date || null,
            });
            navigate("/cms/authors");
        } catch (err) {
            alert("Failed to create author.");
        }
    };

    return (
        <>
            <Link to="/cms/authors" className="cms-back-link">
                &larr; Back to Authors
            </Link>
            <form className="cms-form" onSubmit={handleSubmit}>
                <div className="cms-form-field">
                    <label className="cms-form-label">First Name</label>
                    <input
                        className="cms-form-input"
                        value={form.firstname}
                        onChange={(e) => handleChange("firstname", e.target.value)}
                        required
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Last Name</label>
                    <input
                        className="cms-form-input"
                        value={form.lastname}
                        onChange={(e) => handleChange("lastname", e.target.value)}
                        required
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Bio</label>
                    <input
                        className="cms-form-input"
                        value={form.bio}
                        onChange={(e) => handleChange("bio", e.target.value)}
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Birth Date</label>
                    <input
                        className="cms-form-input"
                        type="date"
                        value={form.birth_date}
                        onChange={(e) => handleChange("birth_date", e.target.value)}
                    />
                </div>
                <button type="submit" className="cms-form-submit">
                    Create Author
                </button>
            </form>
        </>
    );
}

export default CmsAuthorForm;
