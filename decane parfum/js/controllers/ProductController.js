(function () {
  // Controller untuk data dan navigasi produk.
  class ProductController {
    constructor(service = new Decane.ProductService()) {
      this.service = service;
    }

    // Ambil daftar produk, bisa dengan pencarian.
    list(query = "") {
      return query ? this.service.search(query) : this.service.all();
    }

    // Ambil detail produk berdasarkan ID.
    detail(id) {
      return this.service.find(id);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.ProductController = ProductController;
})();
