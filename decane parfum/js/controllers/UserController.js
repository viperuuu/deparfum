(function () {
  // Controller untuk area customer.
  class UserController {
    // Buka dashboard customer.
    static dashboard() {
      location.hash = "#/dashboard";
    }

    // Logout lalu kembali ke home.
    static logout() {
      Decane.SessionManager.logout();
      location.hash = "#/home";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.UserController = UserController;
})();
