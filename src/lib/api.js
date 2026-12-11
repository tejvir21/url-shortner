import axios from "axios";

const SERVER_URL = (import.meta.env.VITE_SERVER_URL || "http://localhost:3000/").replace(/\/?$/, "/");
const CLIENT_URL = (import.meta.env.VITE_CLIENT_URL || "http://localhost:5173/").replace(/\/?$/, "/");

const client = axios.create({
  baseURL: SERVER_URL,
  withCredentials: true,
  timeout: 20000,
});

export function apiError(error, fallback = "Something went wrong. Please try again.") {
  return error?.response?.data?.msg || error?.response?.data?.message || error?.message || fallback;
}

export async function shortenUrl(payload) {
  const { data } = await client.post("api/url/shorten", payload);
  return data;
}

export async function checkAlias(alias) {
  const { data } = await client.get(`api/url/check-alias/${encodeURIComponent(alias)}`);
  return data;
}

export async function bulkShorten(urls) {
  const { data } = await client.post("api/url/bulk-shorten", { urls });
  return data;
}

export async function fetchLinks(params = {}) {
  const { data } = await client.get("api/url/", { params });
  return data;
}

export async function fetchOverview() {
  const { data } = await client.get("api/url/overview");
  return data;
}

export async function fetchAnalytics(shortId) {
  const { data } = await client.get(`api/url/analytics/${encodeURIComponent(shortId)}`);
  return data;
}

export async function updateLink(payload) {
  const { data } = await client.patch("api/url/update", payload);
  return data;
}

export async function deleteLink(shortId) {
  const { data } = await client.post("api/url/delete", { shortId });
  return data;
}

export async function bulkDelete(ids) {
  const { data } = await client.post("api/url/bulk-delete", { ids });
  return data;
}

export async function exportLinks() {
  const { data } = await client.get("api/url/export");
  return data;
}

export async function getRedirectTarget(shortId) {
  const { data } = await client.get(`${encodeURIComponent(shortId)}`);
  return data;
}

export async function loginUser(formData) {
  const { data } = await client.post("api/auth/user/login", formData);
  return data;
}

export async function signupUser(formData) {
  const { data } = await client.post("api/auth/user/signup", formData);
  return data;
}

export async function forgotPassword(email) {
  const { data } = await client.post("api/auth/user/forgot-password", { email });
  return data;
}

export async function resetPassword(token, password) {
  const { data } = await client.post("api/auth/user/reset-password", { token, password });
  return data;
}

export async function logoutUser() {
  const { data } = await client.post("api/auth/user/logout", {});
  return data;
}

export function shortUrlFor(id) {
  return `${CLIENT_URL}${id}`;
}

export default client;
