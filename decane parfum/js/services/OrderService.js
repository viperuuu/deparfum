(function () {
  // Service untuk mengelola data order.
  class OrderService {
    constructor(storage = new Decane.OrderStorage()) {
      this.storage = storage;
    }

    // Ambil semua order dalam bentuk model Order.
    all() {
      return this.storage.all().map((order) => new Decane.Order(order));
    }

    // Buat order baru.
    create(data) {
      return this.storage.create(new Decane.Order(data));
    }

    // Ubah status order dari admin panel.
    updateStatus(id, status) {
      this.storage.updateStatus(id, status);
    }

    // Hitung total revenue dari semua order.
    revenue() {
      return this.all().reduce((sum, order) => sum + order.total, 0);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.OrderService = OrderService;
})();
