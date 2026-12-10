import { cachedRequest } from "./cache.js"
import { getJson } from './http.js';

const UPCOMING_MISSIONS_URL = "https://ll.thespacedevs.com/2.3.0/mission_patches/?limit=20mode=detailed";

export function getMissions() {
    return cachedRequest('featured-missions', async () => {
        const response = await getJson(UPCOMING_MISSIONS_URL);

        return (response.results || []).map(mission => ({
            id:  mission.mission.id,
            title: mission.name,
            image: mission.launches[0].image.image_url,
            description: mission.launches[0].mission.description,
            agency: mission?.agency.name || 'Agencia Espacial',
            status: mission.launches[0].status?.abbrev || "Por Confirmar",
        }))
    })
    
}

