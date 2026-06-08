(function () {
  // Bentuk data favorit: user mana menyukai produk apa.
  class Favorite {
    constructor({ userId = 0, productId, createdAt = new Date().toISOString() }) {
      this.userId = Number(userId);
      this.productId = Number(productId);
      this.createdAt = createdAt;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Favorite = Favorite;
})();
