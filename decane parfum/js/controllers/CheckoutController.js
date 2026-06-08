(function () {
  // Controller untuk membuka halaman checkout.
  class CheckoutController {
    // Arahkan user ke route checkout.
    static open() {
      location.hash = "#/checkout";
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.CheckoutController = CheckoutController;
})();
