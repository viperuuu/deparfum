(function () {
  // Komponen HTML untuk satu kartu produk.
  class ProductCard {
    // Kembalikan template card produk sebagai string HTML.
    static render(product) {
      return `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <div class="card-body">
            <p class="eyebrow">${product.category}</p>
            <h3>${product.name}</h3>
            <p>${product.description || ""}</p>
            <span class="price">${new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(product.price)}</span>
          </div>
        </article>
      `;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.ProductCard = ProductCard;
})();
