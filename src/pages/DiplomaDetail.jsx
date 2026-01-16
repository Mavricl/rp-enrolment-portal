import { Link, Outlet, useParams } from "react-router-dom";
import { diplomas } from "../data/diplomas";

export default function DiplomaDetail() {
  const { diplomaId } = useParams();
  const diploma = diplomas.find((d) => d.id === diplomaId);

  if (!diploma) return <div style={{ padding: 16 }}>Diploma not found.</div>;

  return (
    <div style={{ padding: 16 }}>
      <h2>{diploma.name}</h2>
      <p>{diploma.description}</p>

      <h3>Modules</h3>
      <ul>
        {diploma.modules.map((m) => (
          <li key={m.id}>
            <Link to={`/diplomas/${diploma.id}/${m.id}`}>{m.title}</Link>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 16, padding: 12, border: "1px solid #ddd" }}>
        <Outlet />
      </div>
    </div>
  );
}
