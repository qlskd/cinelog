
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";
import "./App.css";

function App() {
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });

  return () => unsubscribe();
  }, []);

  const [user, setUser] = useState(auth.currentUser);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isLogin) {
        const result = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
        setUser(result.user);
      } else {
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        setUser(result.user);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>CINE<span>LOG</span></h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#collection">My Collection</a>
          {user ? (
            <button className="login-button" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button
              className="login-button"
              onClick={() => document.getElementById("auth")?.scrollIntoView()}
            >
              Login
            </button>
          )}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">YOUR PERSONAL MOVIE ARCHIVE</p>
          <h2>Every movie tells<br />a different story.</h2>
          <p className="hero-description">
            당신이 본 영화, 기억하고 싶은 순간들을 기록하세요.
          </p>
          <button
            className="primary-button"
            onClick={() => document.getElementById("auth")?.scrollIntoView()}
          >
            Get Started
          </button>
        </section>

        {!user ? (
          <section className="auth-section" id="auth">
            <div className="auth-card">
              <p className="eyebrow">WELCOME TO CINELOG</p>
              <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
              <p className="auth-description">
                {isLogin
                  ? "로그인하여 나만의 영화 기록을 확인하세요."
                  : "회원가입하고 영화 아카이브를 시작하세요."}
              </p>

              <form onSubmit={handleAuth}>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password (6자 이상)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />
                <button className="primary-button auth-submit" type="submit">
                  {isLogin ? "Login" : "Sign Up"}
                </button>
              </form>

              {error && <p className="auth-error">{error}</p>}

              <p className="auth-switch">
                {isLogin ? "계정이 없으신가요?" : "이미 계정이 있으신가요?"}
                <button onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}>
                  {isLogin ? "Sign Up" : "Login"}
                </button>
              </p>
            </div>
          </section>
        ) : (
          <section className="collection" id="collection">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR ARCHIVE</p>
                <h2>My Collection</h2>
              </div>
              <span className="movie-count">0 MOVIES</span>
            </div>
            <p className="welcome-user">
              {user.email}님, 환영합니다.
            </p>
            <div className="empty-state">
              <div className="film-icon">✦</div>
              <h3>Your collection starts here.</h3>
              <p>아직 기록된 영화가 없습니다.</p>
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>CINELOG © 2026. YOUR STORY, YOUR CINEMA.</p>
      </footer>
    </div>
  );
}

export default App;
