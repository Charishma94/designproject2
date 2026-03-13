import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const rules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email.endsWith("@gmail.com")) {
      alert("Invalid Gmail! Must end with @gmail.com");
      return;
    }

    if (!rules.length || !rules.uppercase || !rules.special) {
      alert("Password does not meet all requirements");
      return;
    }

    console.log({ email, password, role });
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleSignup}>
          <input type="text" placeholder="Full Name" required />

          <input
            type="email"
            placeholder="Email (must be @gmail.com)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div style={{ textAlign: "left", fontSize: "12px", marginTop: "1px" }}>
            <p style={{ color: rules.length ? "green" : "black" }}>
              • Minimum 8 characters
            </p>
            <p style={{ color: rules.uppercase ? "green" : "black" }}>
              • At least 1 uppercase letter
            </p>
            <p style={{ color: rules.special ? "green" : "black" }}>
              • At least 1 special character
            </p>
          </div>

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit">Signup</button>
        </form>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
