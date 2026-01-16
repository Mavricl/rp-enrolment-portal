import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div style={{ width: "100%" }}>
        <h1 style={{ fontSize: 56, margin: 0 }}>RP Course Enrolment Portal</h1>

        <p style={{ fontSize: 18, marginTop: 14, maxWidth: 800 }}>
          Explore diplomas, view modules using nested routes, and register your interest in a course.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
          <Link to="/diplomas" className="btn">View Diplomas</Link>
          <Link to="/register" className="btn" style={{ background: "#111827" }}>
            Register Interest
          </Link>
        </div>

        <div style={{ marginTop: 18 }} className="muted">
          Tip: Go to <strong>Diplomas</strong> → select a diploma → select a module to see nested routes.
        </div>
      </div>
    </div>
  );
}
