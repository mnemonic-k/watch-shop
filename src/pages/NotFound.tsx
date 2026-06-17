import type { ReactElement } from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound(): ReactElement {
  const navigate = useNavigate();

  return (
    <div>
      <h1>404 – Not Found</h1>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}
