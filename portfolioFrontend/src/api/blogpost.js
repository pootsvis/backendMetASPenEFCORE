import { request } from './http';

export async function getBlogPosts() {
  const response = await fetch('/api/blogpost');
  if (!response.ok) {
    throw new Error(`Ophalen mislukt (status ${response.status})`);
  }
  return response.json();
}

export async function getBlogPost(id, signal) {
  const response = await fetch(`/api/blogpost/${id}`, { signal });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Ophalen mislukt (status ${response.status})`);
  }
  return response.json();
}

export const createBlogPost = (data) =>
  request('/api/blogpost', { method: 'POST', body: JSON.stringify(data) });

export const updateBlogPost = (id, data) =>
  request(`/api/blogpost/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteBlogPost = (id) =>
  request(`/api/blogpost/${id}`, { method: 'DELETE' });