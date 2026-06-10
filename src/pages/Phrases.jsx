import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { phrasesData } from "../data/phrases";

function Phrases() {
  const { country, category } = useParams();
  const navigate = useNavigate();

  const data =
    phrasesData?.[country]?.[category] || [];

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    setFavorites(saved);
  }, []);

  const speakPhrase = (text) => {
    speechSynthesis.cancel();

    const utterance =
      new SpeechSynthesisUtterance(text);

    utterance.volume = 1;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    speechSynthesis.speak(utterance);
  };

  const toggleFavorite = (phrase) => {
    const exists = favorites.find(
      (item) =>
        item.eng === phrase.eng &&
        item.native === phrase.native
    );

    let updated;

    if (exists) {
      updated = favorites.filter(
        (item) =>
          !(
            item.eng === phrase.eng &&
            item.native === phrase.native
          )
      );
    } else {
      updated = [...favorites, phrase];
    }

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  const isFavorite = (phrase) => {
    return favorites.some(
      (item) =>
        item.eng === phrase.eng &&
        item.native === phrase.native
    );
  };

  return (
    <div className="phrases-page">

      <h1>{country}</h1>

      <h2>{category?.toUpperCase()}</h2>

      <p
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Learn essential phrases for your trip ✈
      </p>

      {/* TOP ACTION BUTTONS */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        <button
          className="nav-btn"
          onClick={() =>
            navigate("/favorites")
          }
        >
          ❤️ Favorites
        </button>

        <button
          className="nav-btn"
          onClick={() =>
            navigate(
              `/quiz/${country}/${category}`
            )
          }
        >
          🎯 Start Quiz
        </button>
      </div>

      {data.length === 0 ? (
        <h3
          style={{
            textAlign: "center",
          }}
        >
          No phrases found
        </h3>
      ) : (
        data.map((p, i) => (
          <div
            key={i}
            className="phrase-card"
          >

            <div className="card-actions">

              <button
                className="fav-btn"
                onClick={() =>
                  toggleFavorite(p)
                }
              >
                {isFavorite(p)
                  ? "❤️"
                  : "🤍"}
              </button>

              <button
                className="speak-btn"
                onClick={() =>
                  speakPhrase(
                    p.pronounce
                  )
                }
              >
                🔊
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

export default Phrases;