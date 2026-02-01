import "./login.css";

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <input placeholder="Email" />
        <input placeholder="Password" type="password" />
        <button>Login</button>
      </div>

      <div className="boy">🧍‍♂️</div>
    </div>
  );
}
