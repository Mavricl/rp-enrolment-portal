import { Routes, Route, NavLink } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Diplomas from "./pages/Diplomas";
import DiplomaDetail from "./pages/DiplomaDetail";
import ModuleDetail from "./pages/ModuleDetail";
import Register from "./pages/Register";

export default function App() {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 700 : 500,
    textDecoration: "none"
  });

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <div className="brand">RP Enrolment Portal</div>
          <nav className="nav-links">
            <NavLink to="/" style={linkStyle}>Home</NavLink>
            <NavLink to="/diplomas" style={linkStyle}>Diplomas</NavLink>
            <NavLink to="/register" style={linkStyle}>Register</NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/diplomas" element={<Diplomas />} />
          <Route path="/diplomas/:diplomaId" element={<DiplomaDetail />}>
            <Route path=":moduleId" element={<ModuleDetail />} />
          </Route>

          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </>
  );
}
