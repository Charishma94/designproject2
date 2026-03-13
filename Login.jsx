import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

 const handleLogin = (e) => {
  e.preventDefault();

  const email = e.target[0].value; // get email input
  localStorage.setItem("userEmail", email);

  navigate("/dashboard");
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input type="email" placeholder= "Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">Login</button>
        </form>

        <p>
          New user? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
