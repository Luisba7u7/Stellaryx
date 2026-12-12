import { Link, NavLink, Outlet } from "react-router-dom";
import {
  GalleryVerticalEnd,
  Heart,
  Home,
  Orbit,
  Rocket,
  UserRound,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useSaved } from "../hooks/useSaved.js";
import "./AppLayout.css"

const nav = [
  ["/", "Inicio", Home],
  ["/misiones", "Misiones", Orbit],
  ["/lanzamientos", "Lanzamientos", Rocket],
  ["/galeria", "Galería", GalleryVerticalEnd],
  ["/favoritos", "Favoritos", Heart],
  ["/perfil", "Perfil", UserRound],
];

function Avatar({ user }) {
  const photo =
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture ||
    user?.avatar_url ||
    "https://img.magnific.com/vector-gratis/gradiente-azul-usuario_78370-4692.jpg";

  const displayName =
    user?.name || user?.user_metadata?.name || user?.email || "Usuario";
  const initials = displayName
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <Link className="avatar" to="/perfil" aria-label="Abrir perfil">
      {photo ? (
        <img src={photo} alt="" />
      ) : (
        <span>{initials || <UserRound size={17} />}</span>
      )}
    </Link>
  );
}

export function AppLayout() {
  const { user } = useAuth();
  const savedState = useSaved();
  const { saved } = savedState;
  const savedCount = new Set([
    ...saved.favorites.map((item) => `${item.type}:${item.id}`),
    ...saved.followedMissions.map((item) => `mission:${item.id}`),
    ...saved.followedLaunches.map((item) => `launch:${item.id}`),
  ]).size;
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <BrandLogo />
        <div className="nav-label">EXPLORACIÓN</div>
        <nav className="side-nav">
          {nav.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              end={to === "/"}
              to={to}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === "Favoritos" && savedCount > 0 && <b>{savedCount}</b>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <Avatar user={user} />
        </header>
        <div className="page-content">
          <Outlet context={savedState} />
        </div>
        <nav className="mobile-nav" aria-label="Navegación principal">
          {nav.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              end={to === "/"}
              to={to}
              aria-label={label}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === "Favoritos" && savedCount > 0 && <b>{savedCount}</b>}
            </NavLink>
          ))}
        </nav>
      </main>
    </div>
  );
}
