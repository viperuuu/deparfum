(function () {
  // Manager untuk CRUD produk di dashboard admin.
  class ProductManager {
    constructor(service = new Decane.ProductService()) {
      this.service = service;
    }

    // Ambil semua produk.
    all() {
      return this.service.all();
    }

    // Simpan produk baru atau update produk lama.
    save(data) {
      return this.service.save(data);
    }

    // Hapus produk berdasarkan ID.
    delete(id) {
      this.service.delete(id);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.ProductManager = ProductManager;
})();
