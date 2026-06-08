(function () {
  // Komponen notifikasi kecil di kanan bawah layar.
  class Toast {
    // Tampilkan pesan selama beberapa detik.
    static show(message) {
      let wrap = document.getElementById("toast");
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "toast";
        document.body.appendChild(wrap);
      }
      const item = document.createElement("div");
      item.className = "toast";
      item.textContent = message;
      wrap.appendChild(item);
      setTimeout(() => item.remove(), 3000);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.Toast = Toast;
})();
