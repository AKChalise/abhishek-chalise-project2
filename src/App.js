import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { GameProvider } from "./context/GameContext";

import Home from "./pages/Home";
import GameSelect from "./pages/GameSelect";
import GameEasy from "./pages/GameEasy";
import GameNormal from "./pages/GameNormal";
import Rules from "./pages/Rules";
import HighScores from "./pages/HighScores";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Navbar from "./components/Navbar";

export default function App() {
  return (
    <GameProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<GameSelect />} />
          <Route path="/games/easy" element={<GameEasy />} />
          <Route path="/games/normal" element={<GameNormal />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/scores" element={<HighScores />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
    </GameProvider>
  );
}
