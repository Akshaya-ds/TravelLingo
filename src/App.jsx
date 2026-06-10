import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Phrases from "./pages/Phrases";
import Quiz from "./pages/Quiz";
import Favorites from "./pages/Favorites";

import "./style/style.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/categories/:country"
        element={<Categories />}
      />

      <Route
        path="/phrases/:country/:category"
        element={<Phrases />}
      />
      <Route
        path="/favorites"
        element={<Favorites />}
      />
      <Route
        path="/quiz/:country/:category"
        element={<Quiz />}
      />
    </Routes>
  );
}

export default App;