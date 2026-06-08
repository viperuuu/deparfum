(function () {
  // Bentuk data produk parfum beserta detail aroma.
  class Product {
    constructor(data = {}) {
      this.id = data.id;
      this.name = data.name || "";
      this.category = data.category || "";
      this.price = Number(data.price || 0);
      this.stock = Number(data.stock || 0);
      this.image = data.image || "";
      this.rating = Number(data.rating || 5);
      this.description = data.description || "";
      this.notes = data.notes || "";
      this.longevity = data.longevity || "";
      this.sillage = data.sillage || "";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Product = Product;
})();
