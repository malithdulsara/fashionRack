const Storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
      return [];
    }
  },
  set(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  },
};

function money(n) {
  return parseFloat(n || 0).toFixed(2);
}

// Initialize default products/customers if empty (example data)
(function seedDefaults() {
  if (Storage.get("products").length === 0) {
    const sample = [
      {
        id: generateId(),
        name: "Casual Shirt",
        category: "Shirts",
        price: 2500,
      },
      {
        id: generateId(),
        name: "Formal Shirt",
        category: "Shirts",
        price: 3500,
      },
      { id: generateId(), name: "Jeans", category: "Pants", price: 4000 },
      { id: generateId(), name: "Cap", category: "Accessories", price: 800 },
    ];
    Storage.set("products", sample);
  }
  if (Storage.get("customers").length === 0) {
    const sampleCust = [
      { id: generateId(), name: "Walk-in", phone: "", email: "" },
    ];
    Storage.set("customers", sampleCust);
  }
})();

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function findById(list, id) {
  return list.find((i) => i.id === id);
}

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleString();
}
