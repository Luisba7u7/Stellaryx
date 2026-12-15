import { useOutletContext } from "react-router-dom";
import "./launches.css";
import { CalendarDays, MapPin } from "lucide-react";
import { LoadState } from "../../shared/components/LoadState.jsx";
import { SectionHeading } from "../../shared/components/SectionHeading.jsx";
import { useAsync } from "../../shared/hooks/useAsync.js";
import { getLaunches } from "../../shared/utils/api/launches.js";

export function Launches() {
  const { saved, follow, error } = useOutletContext();
  const { data, loading, error: loadError } = useAsync(getLaunches);

  return (
    <>
      <SectionHeading
        eyebrow="Lanzamientos"
        title="Lanzamientos"
        description="Sigue en tiempo real las próximas misiones al espacio."
      />

      <LoadState
        loading={loading}
        error={loadError || error}
        empty={!loading && !loadError && !data?.length}
      />

      <div className="launch-list">
        {data?.map((item) => {
          const isFollowing = saved.followedLaunches.some(
            (launch) => launch.id === String(item.id),
          );

          return (
            <article className="launch-row" key={item.id}>
              <div
                className="launch-row-image"
                style={
                  item.image
                    ? { backgroundImage: `url("${item.image}")` }
                    : undefined
                }
              >
                
              </div>

              <div className="launch-row-copy">
                <span className="eyebrow">{item.agency}</span>
                <h3>{item.title}</h3>
                <div className="launch-details">
                  <span>
                    <CalendarDays size={14} />
                    {item.date
                      ? `${new Date(item.date).toLocaleString("es-MX", {
                          dataStyle: "medium",
                          timeStyle: "short",
                          timeZone: "UTC",
                        })} UTC`
                      : "Fecha por confirmar"}
                  </span>
                  <span>
                    <MapPin size={14} />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="launch-row-actions">
                <span className="status-pill">
                  <i />
                  {item.status}
                </span>
                <button
                  onClick={() => follow(item)}
                  className={`follow-link ${isFollowing ? "following" : ""}`}
                >
                  {isFollowing ? "Siguiendo" : "Seguir"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
