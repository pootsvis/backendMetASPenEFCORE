export async function getBlogPosts() {
  const response = await fetch('/api/blogpost');
  if (!response.ok) {
    throw new Error(`Ophalen mislukt (status ${response.status})`);
  }
  return response.json();
}

export async function getBlogPost(id, signal) {
  const response = await fetch(`/api/blogpost/${id}`, { signal });

  if (response.status === 404) return null; // id bestaat niet
  if (!response.ok) {
    throw new Error(`Ophalen mislukt (status ${response.status})`);
  }
  return response.json();
}