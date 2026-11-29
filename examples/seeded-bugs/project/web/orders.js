// Order page of the shop.

export async function loadOrderTotal(orderId) {
  const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
  if (!res.ok) throw new Error(`order ${orderId}: ${res.status}`);
  const order = await res.json();
  return `${order.currency} ${order.total.toFixed(2)}`;
}
