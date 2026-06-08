(function () {
  // Manager untuk mengambil daftar customer.
  class CustomerManager {
    // Ambil semua user dengan role customer.
    all() {
      return Decane.LocalStorageManager.get("users", []).filter((user) => user.role === "customer");
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CustomerManager = CustomerManager;
})();
