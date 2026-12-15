import {
  ArrowLeft,
  Home,
  Orbit,
  Satellite,
  
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { BrandLogo } from "../../shared/components/BrandLogo.jsx";
import { useAuth } from "../../shared/hooks/useAuth.js";
import "./not-found.css";

export function NotFound() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const homePath = user ? "/" : "iniciar-sesion";
  const homeLabel = user ? "Volver a Inicio" : "Volver al acceso";

  return (
    <main className="not-found-page">
      <div className="not-found-starts" aria-hidden="true" />
      <div className="not-found-nebula" aria-hidden="true" />
      <div className="not-found-orbit not-found-orbit-one" aria-hidden="true" />
      <div className="not-found-orbit not-found-orbit-two" aria-hidden="true" />

      <header className="not-found-header">
        <BrandLogo />
        <span className="lost-status">SEÑAL PERDIDA</span>
      </header>

      <section className="not-found-content">
        <div className="not-found-ilustration" aria-hidden="true">
          <div className="not-found-planet" />
          <Satellite className="not-found-satellite" size={38} />
          <div className="not-found-code">404</div>
          
        </div>

        <div className="not-found-copy">
          <span className="eyebrow">
            <Orbit size={15} /> COORDENADAS DESCONOCIDAS
          </span>
          <h1>
            Te perdiste <br />
            en el <span>espacio.</span>
          </h1>
          <p>
            Esta página salió de órbita y ya no aparece en nuestros mapas.
            Podemos llevarte de vuelta a una zona conocida.
          </p>

          <div className="not-found-actions">
            <Link className="primary-button" to={homePath}>
               <Home size={18}/> {homeLabel}
            </Link>
            <button className="secondary-button" onClick={() => navigate(-1)}>
                <ArrowLeft size={17}/> Regresar
            </button>
          </div>
          
          <span className="not-found-footnote">
            STELLARYX · EXPLORA SIN LÍMITES
          </span>
        </div>
      </section>
    </main>
  );
}
