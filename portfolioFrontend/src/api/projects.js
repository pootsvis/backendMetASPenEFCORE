export async function getProjects() {
  const response = await fetch('/api/project');
  if (!response.ok) {
    throw new Error(`Ophalen mislukt (status ${response.status})`);
  }
  return response.json();
}

export async function getProject(id, signal) {
  const response = await fetch(`/api/project/${id}`, { signal });

  if (response.status === 404) return null; // id bestaat niet
  if (!response.ok) {
    throw new Error(`Ophalen mislukt (status ${response.status})`);
  }
  return response.json();
}