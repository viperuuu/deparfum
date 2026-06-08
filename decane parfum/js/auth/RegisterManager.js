(function () {
  // Manager untuk proses register customer.
  class RegisterManager {
    constructor(service = new Decane.UserService()) {
      this.service = service;
    }

    // Register user baru lalu arahkan kembali ke login.
    register(data) {
      const user = this.service.register(data);
      location.hash = "#/login";
      return user;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.RegisterManager = RegisterManager;
})();
