(function () {
  // Bentuk data testimoni pelanggan.
  class Testimonial {
    constructor({ id, name, review, rating = 5 }) {
      this.id = id;
      this.name = name;
      this.review = review;
      this.rating = Number(rating);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Testimonial = Testimonial;
})();
