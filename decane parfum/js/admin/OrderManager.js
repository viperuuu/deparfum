(function () {
  // Manager untuk mengelola pesanan dari dashboard admin.
  class OrderManager {
    constructor(service = new Decane.OrderService()) {
      this.service = service;
    }

    // Ambil semua order.
    all() {
      return this.service.all();
    }

    // Ubah status order.
    updateStatus(id, status) {
      this.service.updateStatus(id, status);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.OrderManager = OrderManager;
})();
