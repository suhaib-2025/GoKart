// Cart state management using localStorage
const Cart = {
  get() {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("Failed to parse cart from localStorage", e);
      return [];
    }
  },

  save(cart) {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
      // Dispatch a custom event to notify other scripts of changes
      window.dispatchEvent(new CustomEvent("cart-updated", { detail: cart }));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  },

  add(product, quantity = 1) {
    const cart = this.get();
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }

    this.save(cart);
  },

  remove(id) {
    let cart = this.get();
    cart = cart.filter(item => item.id !== id);
    this.save(cart);
  },

  updateQuantity(id, quantity) {
    const cart = this.get();
    const item = cart.find(item => item.id === id);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.save(cart);
    }
  },

  clear() {
    this.save([]);
  },

  getItemCount() {
    return this.get().reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal() {
    return this.get().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
};
