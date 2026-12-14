import { useMemo } from "react";
import "./favorites.css";
import { Link, useOutletContext } from "react-router-dom";
import { Heart } from "lucide-react";
import { LoadState } from "../../shared/components/LoadState.jsx";
import { MediaCard } from "../../shared/components/MediaCard.jsx";
import { SectionHeading } from "../../shared/components/SectionHeading.jsx";
import { useAsync } from "../../shared/hooks/useAsync";
import { getLaunches } from "../../shared/utils/api/launches.js";
import { getMissions } from "../../shared/utils/api/missions";

export function Favorites() {
  const { saved, favorite, follow, error } = useOutletContext();
  const missions = useAsync(getMissions);
  const launches = useAsync(getLaunches);

  const items = useMemo(() => {
    const details = new Map();
    [...(missions.data || []), ...(launches.data || [])].forEach((item) => {
      details.set(`${item.type}:${item.id}`, item);
    });

    const collection = new Map();
    const followedItems = [
      ...saved.followedMissions,
      ...saved.followedLaunches,
    ];

    followedItems.forEach((reference) => {
      const key = `${reference.type}:${reference.id}`;
      const currentItem = details.get(key) || {};
      const fallbackTitle =
        reference.type === "mission"
          ? "Misión guardada"
          : "Lanzamiento guardado";
      collection.set(key, {
        ...currentItem,
        ...reference,
        title: reference.tittle || currentItem.title || fallbackTitle,
        image: reference.image || currentItem.image || "",
        description: reference.description || currentItem.description,
        isFollowed: true,
      });
    });

    saved.favorites.forEach((savedItems) => {
      const key = `${savedItems.type}:${savedItems.id}`;
      const item = details.get(key);
      collection.set(key, {
        ...(collection.get(key) || {}),
        ...(item || {}),
        ...savedItems,
        isFavorite: true,
      });
    });

    return [...collection.values()];
  }, [saved, missions.data, launches.data]);

  const isLoadingFollowedItems =
    (saved.followedMissions.length > 0 && missions.loading) ||
    (saved.followedLaunches.length > 0 && launches.loading);

  return (
    <>
      <SectionHeading
        eyebrow="TU COLECCIÓN PERSONAL"
        title="Tus favoritos"
        description="Todo lo que guardaste para volver a explorar cuando quieras."
      />

      {error && <p className="inline-error">{error}</p>}
      {isLoadingFollowedItems && <LoadState loading />}
      {(missions.error || launches.error) && items.length === 0 && (
        <LoadState error={missions.error || launches.error} />
      )}

      {items.length > 0 ? (
        <div className="card-grid">
          {items.map((item) => (
            <div className="saved-card" key={`${item.type}:${item.id}`}>
              <span className="saved-type">
                Tipo: {getTypeLabel(item.type)}
              </span>
              <MediaCard
                item={item}
                saved={saved}
                onFavorite={favorite}
                hideFavorite={item.isFollowed && !item.isFavorite}
              />
              {item.isFollowed && (
                <button
                  className="saved-follow-action"
                  onClick={() => follow(item)}
                >
                  Dejar de seguir
                </button>
              )}
            </div>
          ))}
        </div>
      ) : !isLoadingFollowedItems ? (
        <div className="empty-panel">
          <span className="empty-icon">
            <Heart size={24} />
          </span>
          <h2>Tu universo está esperando</h2>
          <p>
            Guarda imágenes, misiones y lanzamientso, y los encontrarás aquí.
          </p>
          <Link to="/galeria" className="primary-button">
            Explorar galería <span>→</span>
          </Link>
        </div>
      ) : null}
    </>
  );
}

function getTypeLabel(type) {
    if(type === 'mission') return 'Misión';
    if(type === 'launch') return 'Lanzamiento'
    return 'Imagen';
}
