// The cart is kept in the browser until the order is placed
export function readCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) ?? [];
  } catch {
    return [];
  }
}

export const writeCart = (items) => localStorage.setItem("cart", JSON.stringify(items));
export const cartTotal = (items) => items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export function addToCart({ id, name, price, stock }) {
  const items = readCart();
  const found = items.find((i) => i.id === id);
  if (found) found.quantity = Math.min(found.quantity + 1, stock);
  else items.push({ id, name, price, stock, quantity: 1 });
  writeCart(items);
}
