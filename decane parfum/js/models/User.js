(function () {
  // Bentuk data user yang dipakai aplikasi.
  class User {
    constructor({ id, name, username = "", email, password = "", role = "customer" }) {
      this.id = id;
      this.name = name;
      this.username = username;
      this.email = email;
      this.password = password;
      this.role = role;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.User = User;
})();
