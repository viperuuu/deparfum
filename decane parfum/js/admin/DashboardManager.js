(function () {
  // Manager untuk menghitung statistik dashboard admin.
  class DashboardManager {
    // Kembalikan ringkasan revenue, order, produk, dan customer.
    stats() {
      const orders = Decane.LocalStorageManager.get("orders", []);
      const products = Decane.LocalStorageManager.get("products", []);
      const customers = Decane.LocalStorageManager.get("users", []).filter((user) => user.role === "customer");
      return {
        totalRevenue: orders.reduce((sum, order) => sum + Number(order.total || 0), 0),
        totalOrders: orders.length,
        totalProducts: products.length,
        totalCustomers: customers.length
      };
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.DashboardManager = DashboardManager;
})();
