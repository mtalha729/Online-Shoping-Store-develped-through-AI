/**
 * LUXE STORE — Cart Module
 * Handles shopping cart state, persistence, and UI updates
 */

const Cart = (() => {
  const STORAGE_KEY = 'luxe_cart';
  let items = [];
  let listeners = [];

  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      items = saved ? JSON.parse(saved) : [];
    } catch {
      items = [];
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    notify();
  }

  function notify() {
    listeners.forEach(fn => fn(getItems()));
  }

  function subscribe(fn) {
    listeners.push(fn);
    return () => {
      listeners = listeners.filter(l => l !== fn);
    };
  }

  function getItems() {
    return [...items];
  }

  function getCount() {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getTotal() {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function addItem(product, quantity = 1) {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity
      });
    }
    save();
  }

  function removeItem(productId) {
    items = items.filter(i => i.id !== productId);
    save();
  }

  function updateQuantity(productId, quantity) {
    const item = items.find(i => i.id === productId);
    if (!item) return;

    if (quantity <= 0) {
      removeItem(productId);
    } else {
      item.quantity = quantity;
      save();
    }
  }

  function clear() {
    items = [];
    save();
  }

  function hasItem(productId) {
    return items.some(i => i.id === productId);
  }

  function getQuantity(productId) {
    const item = items.find(i => i.id === productId);
    return item ? item.quantity : 0;
  }

  load();

  return {
    getItems,
    getCount,
    getTotal,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    hasItem,
    getQuantity,
    subscribe
  };
})();
