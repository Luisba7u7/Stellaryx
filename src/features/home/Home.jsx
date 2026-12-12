import { useCallback, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Images,
  Orbit,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";
import { useAsync } from "../../shared/hooks/useAsync.js";
import { getApod } from "../../shared/utils/api/apod.js";
import { searchImages } from "../../shared/utils/api/images.js"
import { getLaunches } from "../../shared/utils/api/launches.js"
import { getMissions } from "../../shared/utils/api/missions.js"
import { MediaCard } from "../../shared/components/MediaCard.jsx";
import { LoadState } from "../../shared/components/LoadState.jsx";
import { SectionHeading } from "../../shared/components/SectionHeading.jsx";
import "./home.css";

export function Home() {
  const { saved, favorite, error } = useOutletContext();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const apod = useAsync(getApod);
  const missions = useAsync(getMissions);
  const launches = useAsync(getLaunches);
  const fetchGallery = useCallback(() => searchImages('galacies nebula'), []);
  const gallery = useAsync(fetchGallery);
  const hero = apod.data?.image || gallery.data?.[0]?.image;
  const savedImages = saved.favorites.filter(
    (item) => item.type === "image" || item.type === "apod",
  ).length;
  const totalSaved = new Set([
    ...saved.favorites.map((item) => `${item.type}:${item.id}`),
    ...saved.followedMissions.map((item) => `mission:${item.id}`),
    ...saved.followedLaunches.map((item) => `launch:${item.id}`),
  ]).size;

  function search(event) {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    navigate("/galeria", { state: { query: term } });
  }

  return (
    <>
      <section
        className="hero"
        style={hero ? { "--hero-image": `url("${hero}")` } : {}}
      >
        <div className="hero-glow" />
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={13} /> TU VENTANA AL COSMOS
          </span>
          <h1>
            Explora el universo.
            <br />
            <span>Encuentra tu lugar</span> en él.
          </h1>
          <p>
            Misiones que inspiran, lanzamientos en tiempo real e imágenes que
            cuentan la historia del cosmos.
          </p>
          <form className="home-search" onSubmit={search}>
            <Search size={17} />
            <input
              aria-label="Buscar en el universo"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca misiones, planetas, imágenes..."
            />
            <button type="submit" aria-label="Buscar">
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
        <div className="hero-caption">
          <span className="live-dot" />
          IMAGEN ASTRONÓMICA DEL DIA
        </div>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
      </section>
      <div className="stat-grid">
        <Stat icon={Orbit} label="Misiones que sigues" value={saved.followedMissions.length}/>
        <Stat icon={Rocket} label="Lanzamientos que sigues" value={saved.followedLaunches.length}/>
        <Stat icon={Images} label="Images guardadas" value={savedImages}/>
        <Stat icon={Compass} label="Elementos guardados" value={totalSaved}/>
      </div>

      <section className="content-section">
        <SectionHeading
          eyebrow="SIGUE EXPLORANDO"
          title="Misiones destacadas"
          description="Historias que están cambiando nuestra forma de ver el universo."
          action={
            <Link to="/misiones" className="text-link">
              Todas las misiones <ArrowUpRight size={15} />
            </Link>
          }
        />
        <LoadState loading={missions.loading} error={missions.error} />
        
        {missions.data && (
          <div className="card-grid">
            {missions.data.slice(0, 3).map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                saved={saved}
                onFavorite={favorite}
              />
            ))}
          </div>
        )}
      </section>
      <section className="content-section compact-section">
        <SectionHeading
          eyebrow="EN EL HORIZONTE"
          title="Próximo lanzamiento"
          description="Sigue las próximas misiones de las agencias espaciales."
          action={(
            <Link to="/lanzamientos" className="text-link">
              Ver calendario <ArrowUpRight size={15} />
            </Link>
          )}
        />
        <LoadState loading={launches.loading} error={launches.error}/>
        {launches.data?.[0] && (
            <LaunchFeature item={launches.data[0]} favorite={favorite}/>
        )}
      </section>
      {error && <p className="inline-error">{error}</p>}
    </>
  );

  function Stat({ icon: Icon, label, value }) {
    return (
      <div className="stat-card">
        <span className="stat-icon">
          <Icon size={18} />
        </span>
        <div>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      </div>
    );
  }
}

function LaunchFeature({ item, favorite }) {
  const launchImage = item.image;
  const launcDate = item.date
    ? `${new Date(item.date).toLocaleString("es-MX", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "UTC",
      })} UTC`
    : "Fecha por confirmar";

  return (
    <div className="launch-feature">
      <div
        className="launch-image"
        style={
          launchImage
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(8, 17, 34, .12), rgba(8, 17, 34, .1)), url("${launchImage}")`,
              }
            : undefined
        }
      >
        <span className="status-pill">
          <i /> {item.status}
        </span>
      </div>

      <div className="launch-copy">
        <span className="eyebrow">
          {item.agency} . {item.location}
        </span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="launch-bottom">
          <span>{launcDate}</span>
          <button className="text-link" onClick={() => favorite(item)}>
            Guardar lanzamiento <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
