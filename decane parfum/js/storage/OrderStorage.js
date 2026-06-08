(function () {
  // Storage untuk pesanan yang dibuat dari checkout.
  class OrderStorage {
    constructor(key = "orders") {
      this.key = key;
    }

    // Ambil seluruh pesanan.
    all() {
      return Decane.LocalStorageManager.get(this.key, []);
    }

    // Simpan ulang seluruh pesanan.
    save(orders) {
      return Decane.LocalStorageManager.set(this.key, orders);
    }

    // Ambil pesanan milik user tertentu.
    byUser(userId) {
      return this.all().filter((order) => Number(order.userId) === Number(userId));
    }

    // Buat order baru dengan status default pending.
    create(data) {
      const orders = this.all();
      const order = { status: "pending", date: new Date().toISOString().slice(0, 10), ...data, id: data.id || Decane.LocalStorageManager.nextId(this.key) };
      orders.push(order);
      this.save(orders);
      return order;
    }

    // Admin memakai method ini untuk mengubah status pesanan.
    updateStatus(id, status) {
      const orders = this.all().map((order) => Number(order.id) === Number(id) ? { ...order, status } : order);
      this.save(orders);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.OrderStorage = OrderStorage;
})();
