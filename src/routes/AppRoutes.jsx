import { Routes, Route } from "react-router-dom";
import Home from "../pages/public/Home.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
