import { useNavigate, useParams } from "react-router-dom";

const categories = [
  {
    id: "airport",
    icon: "✈️",
    title: "Airport",
    desc: "I just landed. Help me!"
  },
  {
    id: "hotel",
    icon: "🏨",
    title: "Hotel",
    desc: "Need hotel assistance?"
  },
  {
    id: "restaurant",
    icon: "🍜",
    title: "Restaurant",
    desc: "Time to eat!"
  },
  {
    id: "transport",
    icon: "🚕",
    title: "Transport",
    desc: "Getting around city"
  },
  {
    id: "shopping",
    icon: "🛍️",
    title: "Shopping",
    desc: "Let's buy something"
  },
  {
    id: "emergency",
    icon: "🚨",
    title: "Emergency",
    desc: "Important help phrases"
  }
];

function Categories() {
  const navigate = useNavigate();
  const { country } = useParams();

  return (
    <div className="categories-page">
      <h1>{country}</h1>

      <h2>ARE YOU STUCK AT !?</h2>

      <p>Select a situation</p>

      <div className="category-grid">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="category-card"
            onClick={() =>
              navigate(`/phrases/${country}/${cat.id}`)
            }
          >
            <div className="category-icon">
              {cat.icon}
            </div>

            <h3>{cat.title}</h3>

            <p>{cat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;