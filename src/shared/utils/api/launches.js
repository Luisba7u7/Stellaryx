import { cachedRequests } from "./cache.js";
import { getJson } from "./fetchHtpp.js";

const LAUNCHES_URL =
  "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=24&mode=detailed";

export async function getLaunches() {
  return cachedRequests("upcoming-launches", async () => {
    const response = await getJson(LAUNCHES_URL);

    return (response.result || []).map((launch) => ({
      id: launch.id,
      type: "launch",
      title: launch.name,
      image:
        launch.image?.image_url ||
        launch.image?.thumbnail_url ||
        launch.rocket?.configuration?.image_url ||
        launch.rocket?.configuration?.thumbnail_url ||
        launch.launch_service_provider?.logo?.image_url ||
        "",
      description:
        launch.mission?.description ||
        launch.pad?.name ||
        "Próximo lanzamiento espacial",
      date: launch.net,
      agency: launch.launch_service_provider?.name || "Agencia espacial",
      status: translateLaunchStatus(launch.status?.name),
      location: launch.pad?.location?.name || "Ubicación por confirmar",
    }));
  });
}

function translateLaunchStatus(status) {
  if (!status) return "Programado";

  const translations = {
    "go for launch": "Lanzamiento autorizado",
    "to be confirmed": "Por confirmar",
    "to be determined": "Por determinar",
    "launch successful": "Lanzamiento exitoso",
    "launch failure": "Lanzamiento fallido",
    "launch in progress": "Lanzamiento en curso",
    "to be announced": "Por anunciar",
    "launch postponed": "Lanzamiento pospuesto",
    "launch scrubbed": "Lanzamiento cancelado",
  };

  return translations[status.toLowerCase()] || status;
}
