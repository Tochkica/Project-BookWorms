import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/Profile.css";

function Profile() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");

    useEffect(() => {
        api.get("/api/me/")
            .then((res) => {
                setUsername(res.data.username);
                setEmail(res.data.email || "");
                setFirstName(res.data.first_name || "");
                setLastName(res.data.last_name || "");
            })
            .catch((err) => console.error(err));
    }, []);

    const handleSave = (e) => {
        e.preventDefault();
        api.put("/api/me/", { email, first_name: firstName, last_name: lastName })
            .then(() => alert("Profile updated!"))
            .catch((err) => alert(err));
    };

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
            api.delete("/api/me/")
                .then(() => {
                    localStorage.clear();
                    navigate("/login");
                })
                .catch((err) => alert(err));
        }
    };

    return (
        <div className="profile-page">
            <div className="profile-branding">
                <Link to="/" className="profile-logo">Book Worms</Link>
                <p className="profile-tagline">Your reading life, all in one place.</p>
                <p className="profile-subtitle">Your bookshelf, your community.</p>
            </div>
            <form className="profile-card" onSubmit={handleSave}>
                <h1 className="profile-title">My Profile</h1>

                <div className="profile-field">
                    <label className="profile-label">Username</label>
                    <input
                        className="profile-input profile-input-readonly"
                        type="text"
                        value={username}
                        readOnly
                    />
                </div>

                <div className="profile-field">
                    <label className="profile-label">Email</label>
                    <input
                        className="profile-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="profile-field">
                    <label className="profile-label">First Name</label>
                    <input
                        className="profile-input"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>

                <div className="profile-field">
                    <label className="profile-label">Last Name</label>
                    <input
                        className="profile-input"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </div>

                <button className="profile-save" type="submit">Save</button>

                <button className="profile-delete" type="button" onClick={handleDelete}>
                    Delete Account
                </button>
            </form>
        </div>
    );
}

export default Profile;
