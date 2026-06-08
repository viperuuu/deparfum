(function () {
  // Komponen navbar sederhana untuk halaman Decane.
  class Navbar {
    // Kembalikan template navbar sebagai string HTML.
    static render() {
      return `
        <nav class="nav">
          <div class="container nav-inner">
            <a class="brand" href="#/home">Decane Parfum</a>
            <div class="nav-links">
              <a href="#/home">Home</a><a href="#/products">Collection</a><a href="#/cart">Cart</a>
            </div>
          </div>
        </nav>
      `;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Navbar = Navbar;
})();
