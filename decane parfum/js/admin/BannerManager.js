(function () {
  // Manager untuk menyimpan konten banner/hero.
  class BannerManager {
    // Ambil data banner dari localStorage.
    get() {
      return Decane.LocalStorageManager.get("banner", { title: "Discover Your Signature Scent" });
    }

    // Simpan data banner baru.
    save(data) {
      return Decane.LocalStorageManager.set("banner", data);
    }
  }

  window.Decane = window.Decane || {};
  window.Decane.BannerManager = BannerManager;
})();
