
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>CINE<span>LOG</span></h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#collection">My Collection</a>
          <button className="login-button">Login</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">YOUR PERSONAL MOVIE ARCHIVE</p>
          <h2>Every movie tells<br />a different story.</h2>
          <p className="hero-description">
            당신이 본 영화, 기억하고 싶은 순간들을 기록하세요.
          </p>
          <button className="primary-button">Explore My Collection</button>
        </section>

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR ARCHIVE</p>
              <h2>My Collection</h2>
            </div>
            <span className="movie-count">0 MOVIES</span>
          </div>

          <div className="empty-state">
            <div className="film-icon">✦</div>
            <h3>Your collection starts here.</h3>
            <p>아직 기록된 영화가 없습니다.</p>
          </div>
        </section>
      </main>

      <footer>
        <p>CINELOG © 2026. YOUR STORY, YOUR CINEMA.</p>
      </footer>
    </div>
  );
}

export default App;
