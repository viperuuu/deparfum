(function () {
  // Komponen footer website.
  class Footer {
    // Kembalikan template footer sebagai string HTML.
    static render() {
      return `<footer class="footer"><div class="container">Decane Parfum - crafted for memorable modern rituals.</div></footer>`;
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Footer = Footer;
})();
