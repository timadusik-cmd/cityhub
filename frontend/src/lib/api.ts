export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

/**
 * Utility for making API requests to the backend.
 * Automatically prefixes the endpoint with the base API_URL.
 */
export async function apiFetch(endpoint: string, options?: RequestInit) {
  // Remove leading slash if present to avoid double slashes
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  
  const response = await fetch(`${API_URL}/${cleanEndpoint}`, options);
  return response;
}
