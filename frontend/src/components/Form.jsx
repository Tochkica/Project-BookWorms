import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import "../styles/Form.css";
import LoadingIndicator from "./LoadingIndicator";

function Form({ route, method }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const isLogin = method === "login";
    const name = isLogin ? "Login" : "Register";

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();

        try {
            const res = await api.post(route, { username, password });
            if (isLogin) {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
                localStorage.setItem("username", username);
                navigate("/");
            } else {
                navigate("/login");
            }
        } catch (error) {
            alert(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-page">
            <div className="form-branding">
                <Link to="/" className="form-logo">Book Worms</Link>
                <p className="form-tagline">Your reading life, all in one place.</p>
                <p className="form-subtitle">Your bookshelf, your community.</p>
            </div>
            <form onSubmit={handleSubmit} className="form-container">
                <h1 className="form-title">{name}</h1>

                <div className="form-group">
                    <label className="form-label">
                        <span className="label-icon">&#9993;</span> Username
                    </label>
                    <div className="input-wrapper">
                        <span className="input-icon">&#9993;</span>
                        <input
                            className="form-input"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Username"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <div className="label-row">
                        <label className="form-label">
                            <span className="label-icon">&#128274;</span> Password
                        </label>
                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label="Toggle password visibility"
                        >
                            &#128065;
                        </button>
                    </div>
                    <div className="input-wrapper">
                        <span className="input-icon">&#128274;</span>
                        <input
                            className="form-input"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                    </div>
                </div>

                {isLogin && (
                    <div className="form-options">
                        <label className="remember-me">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            Remember me
                        </label>
                        <span className="forgot-password">Forgot password?</span>
                    </div>
                )}

                {loading && <LoadingIndicator />}

                <button className="form-button" type="submit">
                    {name}
                </button>

                <p className="form-footer">
                    {isLogin ? (
                        <>Don't have an account? <Link to="/register">Register</Link></>
                    ) : (
                        <>Already have an account? <Link to="/login">Login</Link></>
                    )}
                </p>
            </form>
        </div>
    );
}

export default Form;
