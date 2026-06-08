(function () {
  // Bentuk data order yang tersimpan setelah checkout.
  class Order {
    constructor({ id, userId = 0, customer, products = [], total = 0, status = "pending", date = new Date().toISOString().slice(0, 10) }) {
      this.id = id;
      this.userId = Number(userId);
      this.customer = customer;
      this.products = products;
      this.total = Number(total);
      this.status = status;
      this.date = date;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Order = Order;
})();
