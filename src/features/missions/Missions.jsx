import { useMemo, useState } from "react";
import "./missions.css";
import { useOutletContext } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { LoadState } from "../../shared/components/LoadState.jsx";
import { MediaCard } from "../../shared/components/MediaCard.jsx";
import { SectionHeading } from "../../shared/components/SectionHeading.jsx";
import { useAsync } from "../../shared/hooks/useAsync.js";
import { getMissions } from "../../shared/utils/api/missions.js";

const statusFilters = [
  ["Todas", "Todas"],
  ["Activa", "Activas"],
  ["En curso", "En curso"],
];

export function Missions() {
  const { saved, favorite, follow, error } = useOutletContext();
  const { data, loading, error: loadError } = useAsync(getMissions);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Todas");

  const missions = useMemo(() => {
    const normalizedQuery = query.toLowerCase();

    return data?.filter((mission) => {
      const matchesQuery = mission.title.toLowerCase().includes(normalizedQuery);
      const matchesStatus = filter === "Todas" || mission.status === filter;
      return matchesQuery && matchesStatus;
    });
  }, [data, filter, query]);

  return (
    <>
      <SectionHeading
        eyebrow="AGENCIAS Y DESCUBRIMIENTOS"
        title="Misiones espaciales"
        description="Conoce las misiones que exploran nuestro sistema solar y más allá."
      />

      <div className="toolbar">
        <div className="filter-tabs">
          {statusFilters.map(([status, label]) => (
            <button
              className={filter === status ? "selected" : ""}
              key={status}
              onClick={() => setFilter(status)}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="search-field">
          <Search size={16} />
          <input
            placeholder="Buscar misiones..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <SlidersHorizontal size={15} />
        </label>
      </div>

      <LoadState
        loading={loading}
        error={loadError || error}
        empty={!loading && !loadError && !missions?.length}
      />

      {console.log(data)}
      
      <div className="card-grid">
        {missions?.map((mission) => {
          const isFollowing = saved.followedMissions.some(
            (item) => item.id === String(mission.id),
          );
          return (
            <div className="mission-wrap" key={mission.id}>
              <MediaCard item={mission} saved={saved} onFavorite={favorite} />
              <button
                className={`follow-link ${isFollowing ? "following" : ""}`}
                onClick={() => follow(mission)}
              >
                {isFollowing ? "Siguiendo" : "Seguir misión"}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
