
import { useEffect, useState } from "react";

import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { auth, db } from "./firebase";
import "./App.css";

function App() {
  const [user, setUser] = useState(auth.currentUser);
  const [movie, setMovie] = useState({
  title: "",
  director: "",
  year: "",
  rating: "5",
  date: "",
  review: "",
  });
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [editingMovieId, setEditingMovieId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        fetchMovies();
      } else {
        setMovies([]);
      }
    });
    return () => unsubscribe();
  }, []);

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
  try {
    await signOut(auth);
    setUser(null);
  } catch (error) {
    console.error("로그아웃 실패:", error);
  }
};

const fetchMovies = async () => {
  if (!auth.currentUser) return;

  try {
    const q = query(
      collection(db, "movies"),
      where("userId", "==", auth.currentUser.uid)
    );

    const querySnapshot = await getDocs(q);

    const movieList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setMovies(movieList);
  } catch (error) {
    console.error("영화 목록 조회 실패:", error);
  }
};

const filteredMovies = movies
  .filter((item) => {
    const keyword = searchTerm.toLowerCase();

    return (
      item.title.toLowerCase().includes(keyword) ||
      item.director.toLowerCase().includes(keyword)
    );
  })
  .sort((a, b) => {
    if (sortOrder === "rating") {
      return b.rating - a.rating;
    }

    return (
      (b.createdAt?.seconds || 0) -
      (a.createdAt?.seconds || 0)
    );
  });

  const handleAddMovie = async (e) => {
  e.preventDefault();

  if (!auth.currentUser) {
    alert("로그인이 필요합니다.");
    return;
  }
  try {
    await addDoc(collection(db, "movies"), {
      ...movie,
      year: Number(movie.year),
      rating: Number(movie.rating),
      userId: auth.currentUser.uid,
      createdAt: serverTimestamp(),
    });
    alert("영화가 저장되었습니다.");
    setMovie({
      title: "",
      director: "",
      year: "",
      rating: "5",
      date: "",
      review: "",
    });
    await fetchMovies();
  } catch (error) {
    console.error(error);
    alert("영화 저장에 실패했습니다.");
  }
};

const handleUpdateMovie = async (e) => {
  e.preventDefault();
  if (!auth.currentUser || !editingMovieId) return;
  try {
    await updateDoc(doc(db, "movies", editingMovieId), {
      title: movie.title,
      director: movie.director,
      year: Number(movie.year),
      rating: Number(movie.rating),
      date: movie.date,
      review: movie.review,
    });
    alert("영화 정보가 수정되었습니다.");
    setMovie({
      title: "",
      director: "",
      year: "",
      rating: "5",
      date: "",
      review: "",
    });
    setEditingMovieId(null);
    await fetchMovies();
  } catch (error) {
    console.error(error);
    alert("영화 수정에 실패했습니다.");
  }
};

const handleDeleteMovie = async (movieId) => {
  const confirmed = window.confirm("이 영화를 삭제하시겠습니까?");
  if (!confirmed) return;
  try {
    await deleteDoc(doc(db, "movies", movieId));

    alert("영화가 삭제되었습니다.");
    await fetchMovies();
  } catch (error) {
    console.error(error);
    alert("영화 삭제에 실패했습니다.");
  }
}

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
            onClick={() => 
              document
                .getElementById(user ? "movie-form" : "auth")
                ?.scrollIntoView({behavior: "smooth"})}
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
          <>
          <section className="add-movie-section">
            <div className="add-movie-container">
              <p className="eyebrow">YOUR MOVIE DIARY</p>
              <h2>Record Your Movie</h2>
              <p className="welcome-user">
                {user.email}님, 환영합니다.
              </p>
              <form
              id="movie-form"
              className="movie-form"
              onSubmit={editingMovieId ? handleUpdateMovie : handleAddMovie}
            >
              <h3>{editingMovieId ? "Edit Movie" : "Add a New Movie"}</h3>
              <input
                type="text"
                placeholder="영화 제목"
                value={movie.title}
                onChange={(e) => setMovie({ ...movie, title: e.target.value })}
                required
              />

              <input
                type="text"
                placeholder="감독"
                value={movie.director}
                onChange={(e) => setMovie({ ...movie, director: e.target.value })}
                required
              />

              <input
                type="number"
                placeholder="개봉 연도"
                value={movie.year}
                onChange={(e) => setMovie({ ...movie, year: e.target.value })}
                min="1888"
                max="2100"
                required
              />

              <label>평점</label>
              <select
                value={movie.rating}
                onChange={(e) => setMovie({ ...movie, rating: e.target.value })}
              >
                <option value="5">★★★★★ (5점)</option>
                <option value="4">★★★★ (4점)</option>
                <option value="3">★★★ (3점)</option>
                <option value="2">★★ (2점)</option>
                <option value="1">★ (1점)</option>
              </select>

              <label>관람일</label>
              <input
                type="date"
                value={movie.date}
                onChange={(e) => setMovie({ ...movie, date: e.target.value })}
                required
              />
              <textarea
                placeholder="영화 감상평을 작성하세요."
                value={movie.review}
                onChange={(e) => setMovie({ ...movie, review: e.target.value })}
                rows="4"
              />
              <button type="submit" className="primary-button">
                {editingMovieId ? "Update Movie" : "Save Movie"}
              </button>
              {editingMovieId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingMovieId(null);
                    setMovie({
                      title: "",
                      director: "",
                      year: "",
                      rating: "5",
                      date: "",
                      review: "",
                    });
                  }}
                >
                  취소
                </button>
              )}
            </form>
            </div>
          </section>
          <section className="collection" id="collection">
            <div className="movie-controls">
              <input
                type="text"
                placeholder="영화 제목 또는 감독 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="latest">최신 등록순</option>
                <option value="rating">평점 높은 순</option>
              </select>
            </div>
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR ARCHIVE</p>
                <h2>My Collection</h2>
              </div>
              <span className="movie-count">
                {filteredMovies.length} / {movies.length} MOVIES
              </span>
            </div>
            {movies.length === 0 ? (
              <div className="empty-state">
                <p>아직 등록된 영화가 없습니다.</p>
              </div>
            ) : filteredMovies.length === 0 ? (
              <div className="empty-state">
                <p>검색 결과가 없습니다.</p>
                <span>다른 제목이나 감독 이름으로 검색해 보세요.</span>
              </div>
            ) : (
              <div className="movie-grid">
                {filteredMovies.map((item) => (
                  <div className="movie-card" key={item.id}>
                    <h3>{item.title}</h3>
                    <p>감독: {item.director}</p>
                    <p>개봉 연도: {item.year}</p>
                    <p>평점: {"★".repeat(item.rating)}</p>
                    <p>관람일: {item.date}</p>
                    <p className="movie-review">{item.review || "감상평 없음"}</p>
                    <div className="movie-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setMovie({
                            title: item.title,
                            director: item.director,
                            year: String(item.year),
                            rating: String(item.rating),
                            date: item.date,
                            review: item.review || "",
                          });
                          setEditingMovieId(item.id);
                          document.getElementById("movie-form")?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }}
                      >
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMovie(item.id)}
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
          </>
        )}
      </main>

      <footer>
        <p>CINELOG © 2026. YOUR STORY, YOUR CINEMA.</p>
      </footer>
    </div>
  );
}

export default App;
