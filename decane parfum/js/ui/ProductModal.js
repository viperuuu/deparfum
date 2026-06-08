(function () {
  // Helper untuk membuka detail produk dari komponen lain.
  class ProductModal {
    // Untuk prototype ini, modal diarahkan ke halaman detail produk.
    static open(product) {
      Decane.Toast.show(`${product.name} siap dilihat di halaman detail.`);
      location.hash = `#/product/${product.id}`;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.ProductModal = ProductModal;
})();
