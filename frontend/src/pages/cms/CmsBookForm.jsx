import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api";

function CmsBookForm() {
    const navigate = useNavigate();
    const [allAuthors, setAllAuthors] = useState([]);
    const [form, setForm] = useState({
        title: "",
        published_date: "",
        isbn13: "",
        author: [],
    });

    useEffect(() => {
        api.get("api/cms/authors/")
            .then((res) => setAllAuthors(res.data))
            .catch(() => alert("Failed to load authors."));
    }, []);

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleAuthorChange = (e) => {
        const selected = Array.from(e.target.selectedOptions, (opt) =>
            Number(opt.value)
        );
        handleChange("author", selected);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("api/cms/books/", form);
            navigate("/cms/books");
        } catch (err) {
            alert("Failed to create book.");
        }
    };

    return (
        <>
            <Link to="/cms/books" className="cms-back-link">
                &larr; Back to Books
            </Link>
            <form className="cms-form" onSubmit={handleSubmit}>
                <div className="cms-form-field">
                    <label className="cms-form-label">Title</label>
                    <input
                        className="cms-form-input"
                        value={form.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        required
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">
                        Authors (hold Ctrl to select multiple)
                    </label>
                    <select
                        className="cms-form-select"
                        multiple
                        value={form.author.map(String)}
                        onChange={handleAuthorChange}
                    >
                        {allAuthors.map((a) => (
                            <option key={a.id} value={a.id}>
                                {a.firstname} {a.lastname}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">Published Date</label>
                    <input
                        className="cms-form-input"
                        type="date"
                        value={form.published_date}
                        onChange={(e) =>
                            handleChange("published_date", e.target.value)
                        }
                        required
                    />
                </div>
                <div className="cms-form-field">
                    <label className="cms-form-label">ISBN-13</label>
                    <input
                        className="cms-form-input"
                        value={form.isbn13}
                        onChange={(e) => handleChange("isbn13", e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="cms-form-submit">
                    Create Book
                </button>
            </form>
        </>
    );
}

export default CmsBookForm;
