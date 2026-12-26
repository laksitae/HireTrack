
import { useState } from "react";
import { GraduationCap, Mail, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    alert("Login authentication will be connected to the backend in a later step.");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-icon">
            <GraduationCap size={28} />
          </div>
          <h2>HireTrack</h2>
        </div>

        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Sign in to continue your career journey.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="form-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="form-input">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="primary-button login-button">
            Sign In <ArrowRight size={18} />
          </button>
        </form>

        <p className="login-footer">
          Your internship journey starts here.
        </p>

        <Link to="/" className="view-all-link">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
