(function () {
  // Mengurus session user yang sedang login.
  class SessionManager {
    // Ambil data session aktif dari localStorage.
    static current() {
      return JSON.parse(localStorage.getItem("user") || "null");
    }

    // Cek apakah user sudah login.
    static isLoggedIn() {
      return Boolean(this.current()?.login_status);
    }

    // Cek login dan role tertentu, misalnya admin.
    static require(role = null) {
      const user = this.current();
      if (!user?.login_status) return false;
      return role ? user.role === role : true;
    }

    // Logout dengan menghapus session.
    static logout() {
      localStorage.removeItem("user");
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.SessionManager = SessionManager;
})();
