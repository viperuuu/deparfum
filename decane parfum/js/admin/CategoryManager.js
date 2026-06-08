(function () {
  // Manager untuk kategori produk parfum.
  class CategoryManager {
    // Ambil semua kategori.
    all() {
      return Decane.LocalStorageManager.get("categories", []);
    }

    // Tambah kategori baru jika belum ada.
    add(name) {
      const categories = this.all();
      if (!categories.includes(name)) categories.push(name);
      Decane.LocalStorageManager.set("categories", categories);
      return categories;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CategoryManager = CategoryManager;
})();
