(function () {
  // Helper utama untuk membaca dan menulis data JSON di localStorage.
  class LocalStorageManager {
    // Ambil data berdasarkan key. Jika data rusak/kosong, pakai fallback.
    static get(key, fallback = []) {
      try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
      } catch (error) {
        return fallback;
      }
    }

    // Simpan value sebagai JSON agar object/array bisa disimpan di browser.
    static set(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
      return value;
    }

    // Hapus satu key dari localStorage.
    static remove(key) {
      localStorage.removeItem(key);
    }

    // Buat ID berikutnya berdasarkan ID terbesar pada koleksi tertentu.
    static nextId(key) {
      const rows = this.get(key, []);
      return rows.length ? Math.max(...rows.map((row) => Number(row.id) || 0)) + 1 : 1;
    }
  }

  // Semua class disimpan di namespace Decane agar bisa dipakai antar file.
  window.Decane = window.Decane || {};
  window.Decane.LocalStorageManager = LocalStorageManager;
})();
