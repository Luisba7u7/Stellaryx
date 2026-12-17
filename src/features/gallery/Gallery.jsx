import { useState, useCallback } from "react";
import "./gallery.css";
import { useLocation, useOutletContext } from "react-router-dom";
import { Search } from "lucide-react";
import { LoadState } from "../../shared/components/LoadState.jsx";
import { MediaCard } from "../../shared/components/MediaCard.jsx";
import { SectionHeading } from "../../shared/components/SectionHeading.jsx";
import { useAsync } from "../../shared/hooks/useAsync.js";
import { searchImages } from "../../shared/utils/api/images.js";

const quickSearches = [
  ["nebula", "Nebulosas"],
  ["planet", "Planetas"],
  ["galaxy", "Galaxias"],
  ["moon", "Lunas"],
  ["mars", "Marte"],
  ["astronaut", "Astronautas"],
];

export function Gallery() {
  const { saved, favorite, error } = useOutletContext();
  const location = useLocation();
  const initialQuery = location.state?.query;
  const [query, setQuery] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);
  const fetchGallery = useCallback(
    () => searchImages(activeQuery),
    [activeQuery],
  );
  const { data, loading, error: loadError } = useAsync(fetchGallery);

  function submitSearch(event) {
    event.preventDefault();
    setActiveQuery(query.trim() || "space");
  }

  function selectQuickSearch(term) {
    setQuery(term);
    setActiveQuery(term);
  }

  return (
    <>
      <SectionHeading
        eyebrow="IMÁGENES DEL COSMOS"
        title="Galería espacial"
        description="Imágenes y descubrimientos de la NASA, directo desde sus archivos."
      />

      <form className="gallery-search" onSubmit={submitSearch}>
        <Search size={18} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Busca planetas, nebulosas, misiones..."
        />
        <button className="primary-button">Buscar</button>
      </form>

      <div className="filter-tabs gallery-tabs">
        {quickSearches.map(([term, label]) => (
          <button
            key={term}
            onClick={() => selectQuickSearch(term)}
            className={activeQuery === term ? "selected" : ""}
          >
            {label}
          </button>
        ))}
      </div>

      <LoadState
        loading={loading}
        error={loadError || error}
        empty={!loading && !loadError && !data?.length}
      />

      <div className="card-grid">
        {data?.map((item) => (
          <MediaCard
            key={item.id}
            item={item}
            saved={saved}
            onFavorite={favorite}
          />
        ))}
      </div>
    </>
  );
}
