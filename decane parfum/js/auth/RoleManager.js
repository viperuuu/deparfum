(function () {
  // Helper untuk mengecek role user dan menentukan route dashboard.
  class RoleManager {
    // Benar jika session adalah admin.
    static isAdmin(user = Decane.SessionManager.current()) {
      return user?.role === "admin";
    }

    // Benar jika session adalah customer.
    static isCustomer(user = Decane.SessionManager.current()) {
      return user?.role === "customer";
    }

    // Tentukan halaman dashboard sesuai role.
    static dashboardRoute(user = Decane.SessionManager.current()) {
      return user?.role === "admin" ? "#/admin" : "#/dashboard";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.RoleManager = RoleManager;
})();
