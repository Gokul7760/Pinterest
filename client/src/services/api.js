const API_URL = import.meta.env.VITE_API_URL || "/api";

function getToken() {
  return localStorage.getItem("zuntra_token");
}

async function request(path, options = {}) {
  const headers = options.body instanceof FormData ? {} : { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...headers, ...options.headers }
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const api = {
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  me: () => request("/auth/me"),
  posts: (params) => request(`/posts?${new URLSearchParams(params)}`),
  post: (id) => request(`/posts/${id}`),
  createPost: (formData) => request("/posts", { method: "POST", body: formData }),
  likePost: (id) => request(`/posts/${id}/like`, { method: "POST" }),
  savePost: (id) => request(`/posts/${id}/save`, { method: "POST" }),
  comment: (id, body) => request(`/posts/${id}/comments`, { method: "POST", body: JSON.stringify({ body }) }),
  profile: (username) => request(`/users/${username}`),
  updateProfile: (payload) => request("/users/me/profile", { method: "PUT", body: JSON.stringify(payload) })
};
