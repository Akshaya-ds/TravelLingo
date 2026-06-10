import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    setFavorites(saved);
  }, []);

  const removeFavorite = (phrase) => {
    const updated = favorites.filter(
      (item) =>
        !(
          item.eng === phrase.eng &&
          item.native === phrase.native
        )
    );

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="phrases-page">

      <h1>❤️ Favorites</h1>

      <h2>Your Saved Travel Phrases</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "35px",
        }}
      >
        <button
          className="nav-btn"
          onClick={() => navigate("/")}
        >
          🏠 Back Home
        </button>
      </div>

      {favorites.length === 0 ? (

        <div className="result-card">

          <h1>💔</h1>

          <h2>No Favorites Yet</h2>

          <p
            style={{
              marginTop: "15px",
              opacity: 0.8,
            }}
          >
            Save phrases using the ❤️ button
            while learning.
          </p>

        </div>

      ) : (

        favorites.map((p, i) => (

          <div
            key={i}
            className="phrase-card"
          >

            <div className="card-actions">

              <button
                className="fav-btn"
                onClick={() =>
                  removeFavorite(p)
                }
              >
                🗑️
              </button>

            </div>

            <h3>
              🇬🇧 {p.eng}
            </h3>

            <p>
              <strong>
                🌍 Native:
              </strong>
              <br />
              {p.native}
            </p>

            <p>
              <strong>
                🗣 Pronunciation:
              </strong>
              <br />
              {p.pronounce}
            </p>

          </div>

        ))

      )}

    </div>
  );
}

export default Favorites;