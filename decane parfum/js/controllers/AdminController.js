(function () {
  // Controller untuk melindungi dan membuka area admin.
  class AdminController {
    // Hanya admin yang boleh masuk ke route admin.
    static dashboard() {
      if (!Decane.SessionManager.require("admin")) {
        location.hash = "#/login";
        return false;
      }
      location.hash = "#/admin";
      return true;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.AdminController = AdminController;
})();
