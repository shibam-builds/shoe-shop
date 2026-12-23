import { useState } from "react";
import "./login.css";

function Login({ onClose }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      isSignup
        ? "Account UI demo — authentication is not connected yet."
        : "Login UI demo — authentication is not connected yet."
    );
  };

  return (
    <main className="auth-page">
      <button className="auth-back" onClick={onClose}>
        ← Back to store
      </button>

      <section className="auth-container">
        <div className="auth-visual">
          <div className="auth-brand">THE LAST ROOM</div>
          <div className="auth-visual-content">
            <span>THE ART OF EVERYDAY</span>
            <h1>Made to move.<br />Made to stay.</h1>
            <p>Thoughtfully selected footwear for every version of you.</p>
          </div>
          <span className="auth-visual-bottom">
            FOOTWEAR · OBJECTS · EVERYDAY
          </span>
        </div>

        <div className="auth-form-side">
          <div className="auth-form-wrap">
            <div className="auth-small-brand">THE LAST ROOM</div>

            <span className="auth-eyebrow">
              {isSignup ? "JOIN OUR WORLD" : "WELCOME BACK"}
            </span>

            <h2>
              {isSignup ? "Create an account." : "Good to see you."}
            </h2>

            <p className="auth-description">
              {isSignup
                ? "Create an account and make yourself at home."
                : "Sign in to continue your journey with us."}
            </p>

            <form onSubmit={handleSubmit}>
              {isSignup && (
                <div className="auth-field">
                  <label>FULL NAME</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label>EMAIL ADDRESS</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="auth-field">
                <label>PASSWORD</label>
                <div className="auth-password">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    minLength="6"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {isSignup && (
                <div className="auth-field">
                  <label>CONFIRM PASSWORD</label>
                  <input
                    type="password"
                    placeholder="Confirm your password"
                    minLength="6"
                    required
                  />
                </div>
              )}

              {!isSignup && (
                <div className="auth-options">
                  <label className="auth-remember">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <button type="button" className="auth-forgot">
                    Forgot password?
                  </button>
                </div>
              )}

              <button type="submit" className="auth-submit">
                {isSignup ? "CREATE ACCOUNT" : "SIGN IN"}
                <span>→</span>
              </button>
            </form>

            <div className="auth-switch">
              {isSignup
                ? "Already have an account?"
                : "New to The Last Room?"}

              <button onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? "Sign in" : "Create account"}
              </button>
            </div>

            <div className="auth-terms">
              By continuing, you agree to our Terms & Privacy Policy.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;