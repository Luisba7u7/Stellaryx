const requests = new Map();
console.log(requests)
export function cachedRequests(key, fetcher) {
    if(!requests.has(key)){
        const request = fetcher().catch(error => {
            requests.delete(key);
            throw error;
        });
        requests.set(key, request);
    }

    return requests.get(key)
}