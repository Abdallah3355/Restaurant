// Small cart helper using localStorage and a custom 'cart_update' event
const STORAGE_KEY = 'cart';

function parsePrice(price) {
  if (typeof price === 'number') return price;
  // Accept strings like "$8.99" or "8.99"
  return parseFloat(String(price).replace(/[^0-9.-]+/g, '')) || 0;
}

export function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch (e) {
    return { items: [] };
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    // notify other parts of the app (same-tab)
    window.dispatchEvent(new Event('cart_update'));
  } catch (e) {
    // ignore
  }
}

export function addItem(item, qty = 1) {
  const cart = getCart();
  const existing = cart.items.find(i => i.id === item.id);
  if (existing) {
    existing.quantity = (existing.quantity || 0) + qty;
  } else {
    cart.items.push({
      id: item.id,
      name: item.name,
      price: String(item.price),
      img: item.img,
      quantity: qty
    });
  }
  saveCart(cart);
  return cart;
}

export function removeItem(id) {
  const cart = getCart();
  cart.items = cart.items.filter(i => i.id !== id);
  saveCart(cart);
  return cart;
}

export function setQuantity(id, quantity) {
  const cart = getCart();
  const found = cart.items.find(i => i.id === id);
  if (found) {
    found.quantity = Math.max(0, Math.floor(quantity));
  }
  cart.items = cart.items.filter(i => i.quantity > 0);
  saveCart(cart);
  return cart;
}

export function clearCart() {
  const cart = { items: [] };
  saveCart(cart);
  return cart;
}

export function getTotals() {
  const cart = getCart();
  const totals = cart.items.reduce(
    (acc, it) => {
      const p = parsePrice(it.price);
      acc.totalQuantity += (it.quantity || 0);
      acc.totalPrice += p * (it.quantity || 0);
      return acc;
    },
    { totalQuantity: 0, totalPrice: 0 }
  );
  return totals;
}