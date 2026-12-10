import { cachedRequests } from "./cache.js";
import { getJson } from "./fetchHtpp";

const APOD_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

export async function getApod() {
  return cachedRequests("nasa-apod-today", async () => {
    const response = await getJson(APOD_URL);
    const data = (Array.isArray(response) ? response[0] : response) || {};
    const imageFromHtml = data.basic_html?.match(
      /<img[^>]+src=["']([^"']+)["']/i,
    )?.[1];
    const image = data.hdurl || imageFromHtml || "";

    return {
      id: String(data.date || data.post_id || "today"),
      type: "apod",
      title: data.title || "Imagen astronómica del día",
      image,
      description: data.explanation || "",
      date: data.date || "",
      mediaType: data.media_type || "image",
    };
  });
}
