(function () {
  // Controller kecil untuk navigasi halaman home.
  class HomeController {
    // Buka route home.
    static open() {
      location.hash = "#/home";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.HomeController = HomeController;
})();
