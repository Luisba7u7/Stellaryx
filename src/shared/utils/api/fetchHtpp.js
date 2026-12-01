export async function getJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`La API respondió con el estado: ${response.status}`);
  }

  return response.json();
}
