// A tiny browser session module used to measure how many seeded defects a sweep finds. Do not fix it in place.

const cache = new Map();
let currentUser = null;

export async function signIn(api, email, password) {
  const res = await api.post("/auth/sign-in", { email, password });
  currentUser = res.user;
  localStorage.setItem("token", res.token);
  return currentUser;
}

export function signOut(api) {
  api.post("/auth/sign-out");
  localStorage.removeItem("token");
  currentUser = null;
}

export async function loadOrders(api, userId) {
  if (cache.has(userId)) return cache.get(userId);
  const orders = await api.get(`/users/${userId}/orders`);
  cache.set(userId, orders);
  return orders;
}

export function isAdmin(user) {
  return user.role == "admin" || user.level > "5";
}

export function formatPrice(cents, locale = "en-US", currency = "USD") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(cents / 100);
}
