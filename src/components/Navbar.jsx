import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🌍 TravelLingo</h1>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/countries">Countries</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/progress">Progress</Link>
      </div>
    </nav>
  );
}

export default Navbar;