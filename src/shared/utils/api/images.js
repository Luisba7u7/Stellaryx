import { cachedRequests } from "./cache.js";
import { getJson } from "./fetchHtpp";

const NASA_IMAGES_URL = "https://images-api.nasa.gov/search";

export function searchImages(query = "space") {
  const normalizedQuery = query.trim().toLowerCase();

  return cachedRequests(`nasa-images:${normalizedQuery}`, async () => {
    const url = new URL(NASA_IMAGES_URL);
    url.searchParams.set("q", query);
    url.searchParams.set("media_type", "image");
    url.searchParams.set("page_size", "30");

    const response = await getJson(url.toString());

    return (response.collection?.items || [])
      .map((item) => {
        const details = item.data?.[0] || {};
        return {
          id: details.nasa_id,
          type: "image",
          title: details.title || "Imagen espacial",
          image: item.links?.find((link) => link.rel === "preview")?.href,
          description: details.description || "",
          date: details.date_created?.slice(0, 10),
          center: details.center,
        };
      })
      .filter((item) => item.image);
  });
}
