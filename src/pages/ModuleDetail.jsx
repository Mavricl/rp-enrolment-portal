import { useParams } from "react-router-dom";
import { diplomas } from "../data/diplomas";

export default function ModuleDetail() {
  const { diplomaId, moduleId } = useParams();
  const diploma = diplomas.find((d) => d.id === diplomaId);
  const module = diploma?.modules.find((m) => m.id === moduleId);

  if (!module) return null;

  return (
    <div className="card">
      <div className="badge">Module</div>
      <h3 style={{ marginTop: 10 }}>{module.title}</h3>
      <p className="muted">{module.details}</p>
    </div>
  );
}
