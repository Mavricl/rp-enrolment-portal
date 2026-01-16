import { Link } from "react-router-dom";
import { diplomas } from "../data/diplomas";

export default function Diplomas() {
  return (
    <div>
      <h2>Diplomas</h2>
      <p className="muted">Select a diploma to view available modules.</p>

      <div className="grid">
        {diplomas.map((d) => (
          <div key={d.id} className="card">
            <div className="badge">{d.id.toUpperCase()}</div>
            <h3 style={{ marginTop: 10 }}>{d.name}</h3>
            <p className="muted">{d.description}</p>
            <Link to={`/diplomas/${d.id}`}>View modules →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
