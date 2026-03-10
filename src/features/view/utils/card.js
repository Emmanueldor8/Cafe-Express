const CART_KEY = "undergold_cart";
const CART_EVENT = "cart-updated";

const parseCart = (value) => {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const getCart = () => {
  if (typeof window === "undefined") return [];
  return parseCart(localStorage.getItem(CART_KEY));
};

export const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent(CART_EVENT));
};

export const addToCart = (product) => {
  const cart = getCart();

  const exists = cart.find((p) => p.id === product.id);

  if (!exists) {
    cart.push(product);
  }

  saveCart(cart);
};

export const removeFromCart = (id) => {
  const cart = getCart().filter((p) => p.id !== id);
  saveCart(cart);
};

export const clearCart = () => {
  saveCart([]);
};

export const CART_STORAGE_EVENT = CART_EVENT;