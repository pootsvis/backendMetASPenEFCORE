import { request } from './http';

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

export const createProject = (data) =>
  request('/api/project', { method: 'POST', body: JSON.stringify(data) });

export const updateProject = (id, data) =>
  request(`/api/project/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteProject = (id) =>
  request(`/api/project/${id}`, { method: 'DELETE' });