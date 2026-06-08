(function () {
  // Service berisi aturan bisnis untuk register, login, dan logout user.
  class UserService {
    constructor(storage = new Decane.UserStorage()) {
      this.storage = storage;
    }

    // Register customer baru dengan validasi email dan password.
    register(data) {
      if (this.storage.findByEmail(data.email)) throw new Error("Email sudah terdaftar.");
      if (String(data.password || "").length < 8) throw new Error("Password minimal 8 karakter.");
      if (data.password !== data.confirm) throw new Error("Konfirmasi password harus sama.");
      return this.storage.create(new Decane.User(data));
    }

    // Login user lalu simpan session aktif ke localStorage.
    login(email, password) {
      const user = this.storage.findByEmail(email);
      if (!user || user.password !== password) throw new Error("Email atau password salah.");
      const session = { user_id: user.id, name: user.name, email: user.email, role: user.role, login_status: true };
      localStorage.setItem("user", JSON.stringify(session));
      return session;
    }

    // Hapus session aktif.
    logout() {
      localStorage.removeItem("user");
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.UserService = UserService;
})();
