import { Link } from "react-router-dom";

export function BrandLogo() {
  return (
    <Link to="/" className="brand" aria-label="Stellaryx, ir a Inicio">
      <img src="/public/images/Logo-stellaryx.png" alt="Stellaryx" />
      <span className="brand-name">
        Stellaryx
        <small>EXPLORA SIN LÍMITES</small>
      </span>
    </Link>
  );
}
