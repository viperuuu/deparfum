(function () {
  // Manager untuk proses login dari form.
  class LoginManager {
    constructor(service = new Decane.UserService()) {
      this.service = service;
    }

    // Login lalu arahkan user ke dashboard sesuai role.
    login(email, password) {
      const session = this.service.login(email, password);
      location.hash = Decane.RoleManager.dashboardRoute(session);
      return session;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.LoginManager = LoginManager;
})();
