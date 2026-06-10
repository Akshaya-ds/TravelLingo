import { useNavigate } from "react-router-dom";

const countries = [
  { name: "Japan", flag: "🇯🇵" },
  { name: "France", flag: "🇫🇷" },
  { name: "Italy", flag: "🇮🇹" },
  { name: "Spain", flag: "🇪🇸" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "China", flag: "🇨🇳" },
  { name: "South Korea", flag: "🇰🇷" },
  { name: "UAE", flag: "🇦🇪" },
  { name: "Thailand", flag: "🇹🇭" },
  { name: "Singapore", flag: "🇸🇬" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="hero">
        <h1>🌍 TravelLingo</h1>

        <h2>WHERE ARE YOU TRAVELLING !?</h2>

        <p>
          Speak Anywhere. Travel Everywhere.
        </p>
      </div>

      <div className="country-grid">
        {countries.map((country) => (
          <div
            key={country.name}
            className="country-card"
            onClick={() =>
              navigate(`/categories/${country.name}`)
            }
          >
            <div className="flag">
              {country.flag}
            </div>

            <h3>{country.name}</h3>

            <span>
              Tap to learn travel phrases ✈
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;