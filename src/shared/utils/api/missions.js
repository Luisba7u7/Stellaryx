import { cachedRequests } from "./cache.js";
import { getJson } from "./fetchHtpp";

const UPCOMING_MISSIONS_URL =
  "https://ll.thespacedevs.com/2.3.0/mission_patches/?limit=20&mode=detailed";


export function getMissions() {
  return cachedRequests("featured-missions:detailed-v2", async () => {
    const response = await getJson(UPCOMING_MISSIONS_URL);
    
    return (response.results || [])
      .filter((patch) => {
        const launch = patch?.launches?.[0];
        return Boolean(
          patch?.id != null &&
            patch.name &&
            patch.agency?.name &&
            launch?.mission?.description &&
            launch.image?.image_url &&
            launch.status?.abbrev,
        );
      })
      .map((patch) => {
        const launch = patch.launches[0];

        return {
          id: String(patch.id),
          type: "mission",
          title: patch.name,
          image: launch.image.image_url,
          description: launch.mission.description,
          agency: patch.agency.name,
          status: launch.status.abbrev,
        };
      });
  });
}
