(function () {
  // Storage khusus data user/customer/admin.
  class UserStorage {
    constructor(key = "users") {
      this.key = key;
    }

    // Ambil semua user dari localStorage.
    all() {
      return Decane.LocalStorageManager.get(this.key, []);
    }

    // Simpan ulang seluruh daftar user.
    save(users) {
      return Decane.LocalStorageManager.set(this.key, users);
    }

    // Cari user berdasarkan email, dipakai saat login dan validasi register.
    findByEmail(email) {
      return this.all().find((user) => user.email.toLowerCase() === String(email).toLowerCase());
    }

    // Tambahkan user baru dengan ID otomatis.
    create(data) {
      const users = this.all();
      const user = { role: "customer", ...data, id: data.id || Decane.LocalStorageManager.nextId(this.key) };
      users.push(user);
      this.save(users);
      return user;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.UserStorage = UserStorage;
})();
