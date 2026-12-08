import { ArrowUpRight, Heart } from "lucide-react";

export function MediaCard({
  item,
  saved,
  onFavorite,
  onClick,
  hideFavorite = false,
}) {
  const isFavorite = saved.favorites.some(
    (savedItem) =>
      savedItem.type === item.type && String(savedItem.id) === String(item.id),
  );

  return (
    <article className="media-card">
      <button
        className="image-button"
        onClick={() => onClick?.(item)}
        aria-label={`Ver ${item.title}`}
      >
        <img src={item.image} alt={item.title} loading="lazy" />
        <span className="card-open">
          <ArrowUpRight size={16} />
        </span>
      </button>

      <div className="media-info">
        <div className="media-meta">
          <span>{item.agency || "NASA"}</span>
          {item.date && (
            <span>
              {new Date(item.date).toLocaleDateString("es-MX", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
            </span>
          )}
        </div>
        <h3>{item.title}</h3>
        <p>{item.description || "Una nueva historia entre las estrellas"}</p>
        {!hideFavorite && (
          <button
            className={`icon-button favorite-button ${isFavorite ? "is-favorite" : ""}`}
            aria-label={
              isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"
            }
            onClick={() => onFavorite?.(item)}
          >
            <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        )}
      </div>
    </article>
  );
}
