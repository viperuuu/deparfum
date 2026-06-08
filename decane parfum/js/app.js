const DB_KEYS = ["users", "products", "cart", "orders", "testimonials", "categories", "favorites", "siteConfig"];

const productImages = [
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1595425964071-2c1ecb4716ca?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1585386959984-a41552231658?auto=format&fit=crop&w=900&q=85"
];

const seed = {
  users: [
    { id: 1, name: "Admin Decane", username: "admin", email: "admin@decane.test", password: "admin12345", role: "admin" },
    { id: 2, name: "Nadia Aurelia", username: "nadia", email: "customer@decane.test", password: "customer123", role: "customer", avatar: "" }
  ],
  categories: ["Floral", "Woody", "Amber", "Fresh", "Oriental"],
  products: [
    { id: 1, name: "Noir Ambre", category: "Amber", price: 385000, stock: 18, image: productImages[0], rating: 4.9, description: "Aroma amber gelap dengan sentuhan vanilla, saffron, dan resin hangat.", notes: "Saffron, amber, vanilla, cedar", longevity: "8-10 jam", sillage: "Strong" },
    { id: 2, name: "Velvet Rose", category: "Floral", price: 340000, stock: 22, image: productImages[1], rating: 4.8, description: "Rose modern yang lembut, elegan, dan cocok untuk malam spesial.", notes: "Rose de mai, lychee, musk", longevity: "6-8 jam", sillage: "Moderate" },
    { id: 3, name: "Cedar Smoke", category: "Woody", price: 420000, stock: 14, image: productImages[2], rating: 4.9, description: "Cedarwood smoky dengan leather tipis untuk karakter tegas dan premium.", notes: "Cedar, leather, incense, vetiver", longevity: "9-12 jam", sillage: "Strong" },
    { id: 4, name: "Aqua Neroli", category: "Fresh", price: 295000, stock: 30, image: productImages[3], rating: 4.7, description: "Neroli segar, citrus bersih, dan musk yang terasa rapi sepanjang hari.", notes: "Neroli, bergamot, white musk", longevity: "5-7 jam", sillage: "Soft" },
    { id: 5, name: "Golden Oud", category: "Oriental", price: 510000, stock: 10, image: productImages[4], rating: 5, description: "Oud mewah yang dibuat lebih halus dengan madu dan rempah hangat.", notes: "Oud, honey, cinnamon, sandalwood", longevity: "10-12 jam", sillage: "Beast" },
    { id: 6, name: "Musk Atelier", category: "Fresh", price: 275000, stock: 25, image: productImages[5], rating: 4.6, description: "Clean musk dengan pear dan iris, minimalis tetapi meninggalkan kesan mahal.", notes: "Pear, iris, clean musk", longevity: "6-8 jam", sillage: "Moderate" }
  ],
  cart: [],
  orders: [
    { id: 1, userId: 2, customer: "Nadia Aurelia", products: [{ productId: 1, name: "Noir Ambre", qty: 1, price: 385000 }], total: 385000, status: "processing", date: "2026-06-07" }
  ],
  favorites: [],
  testimonials: [
    { id: 1, name: "Raka", review: "Wanginya polished, tahan lama, dan packaging terasa premium.", rating: 5 },
    { id: 2, name: "Maya", review: "Velvet Rose jadi signature scent baru saya.", rating: 5 }
  ],
  siteConfig: {
    heroTitle: "Discover Your Signature Scent",
    heroSubtitle: "Decane Parfum mempersembahkan koleksi aroma premium dengan karakter modern, elegan, dan tahan lama untuk momen yang tak terlupakan.",
    heroBackground: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1800&q=85",
    contactText: "Hubungi Decane Parfum melalui WhatsApp untuk konsultasi aroma dan pengiriman."
  }
};

const state = {
  search: "",
  selectedSize: "30ml",
  adminTab: "dashboard",
  adminProductSearch: "",
  userTab: "dashboard"
};

function initDb() {
  DB_KEYS.forEach((key) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(seed[key] || []));
  });
  const users = read("users");
  if (!users.some((user) => user.email === "admin@decane.test")) {
    users.unshift(seed.users[0]);
    write("users", users);
  }
  const categories = read("categories");
  seed.categories.forEach((category) => {
    if (!categories.includes(category)) categories.push(category);
  });
  write("categories", categories);
  if (!localStorage.getItem("siteConfig")) write("siteConfig", seed.siteConfig);
}

function read(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function currentUser() {
  return JSON.parse(localStorage.getItem("user") || "null");
}

function setUser(user) {
  localStorage.setItem(
    "user",
    JSON.stringify({ user_id: user.id, name: user.name, email: user.email, role: user.role, login_status: true, avatar: user.avatar || "" })
  );
}

function getSiteConfig() {
  return JSON.parse(localStorage.getItem("siteConfig") || JSON.stringify(seed.siteConfig));
}

function saveSiteConfig(config) {
  write("siteConfig", config);
}

function updateCurrentUser(user) {
  const existing = currentUser() || {};
  const updatedUser = { ...existing, name: user.name, email: user.email, avatar: user.avatar || existing.avatar || "" };
  localStorage.setItem("user", JSON.stringify(updatedUser));
  const users = read("users").map((u) => (u.id === user.id ? { ...u, name: user.name, email: user.email, avatar: user.avatar || u.avatar || "" } : u));
  write("users", users);
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function logout() {
  localStorage.removeItem("user");
  toast("Anda berhasil logout.");
  go("home");
}

function money(value) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

function toast(message) {
  const wrap = document.getElementById("toast");
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  wrap.appendChild(item);
  setTimeout(() => item.remove(), 3000);
}

function route() {
  const [name = "home", param = ""] = location.hash.replace("#/", "").split("/");
  return { name, param };
}

function go(name) {
  location.hash = `#/${name}`;
}

function nav() {
  const user = currentUser();
  const cartCount = read("cart").filter((item) => !user || item.userId === user.user_id).reduce((sum, item) => sum + item.qty, 0);
  return `
    <nav class="nav">
      <div class="container nav-inner">
        <div class="nav-left">
          <a class="brand" href="#/home">Decane Parfum</a>
          <p class="nav-tagline">Luxury perfume with a modern signature</p>
        </div>
        <div class="nav-center">
          <div class="nav-links">
            <a href="#/home">Home</a>
            <a href="#/products">Collection</a>
            <a href="#/about">About</a>
            <a href="#/contact">Contact</a>
          </div>
        </div>
        <div class="nav-right">
          <label class="search-field">
            <input class="search" id="globalSearch" placeholder="Search scent" value="${state.search}" />
          </label>
          <div class="nav-buttons">
            <button class="icon-btn nav-cart" data-route="cart" aria-label="Cart">
              <span class="icon">🛒</span>
              <span class="badge">${cartCount}</span>
            </button>
            <button class="nav-action" data-route="${user ? (user.role === "admin" ? "admin" : "dashboard") : "login"}">${user ? "Account" : "Login"}</button>
          </div>
        </div>
      </div>
    </nav>
  `;
}

function footer() {
  return `<footer class="footer"><div class="container">Decane Parfum - crafted for memorable modern rituals.</div></footer>`;
}

function shell(content) {
  document.getElementById("app").innerHTML = `<div class="app-shell">${nav()}${content}${footer()}</div>`;
  bindGlobal();
}

function bindGlobal() {
  document.querySelectorAll("[data-route]").forEach((button) => button.addEventListener("click", () => go(button.dataset.route)));
  const search = document.getElementById("globalSearch");
  if (search) {
    search.addEventListener("input", (event) => {
      state.search = event.target.value;
      if (route().name !== "products") go("products");
      else render();
    });
  }
}

function productCard(product) {
  return `
    <article class="product-card fade-up">
      <div class="product-badge">★ ${product.rating}</div>
      <img src="${product.image}" alt="${product.name}" />
      <div class="card-body">
        <p class="eyebrow">${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="section-head" style="margin: 0;">
          <span class="price">${money(product.price)}</span>
          <span class="rating">${product.sillage}</span>
        </div>
        <div class="btn-row">
          <button class="btn ghost" data-detail="${product.id}">Detail</button>
          <button class="btn" data-add="${product.id}">Add To Cart</button>
        </div>
      </div>
    </article>
  `;
}

function bindProductActions() {
  document.querySelectorAll("[data-detail]").forEach((button) => button.addEventListener("click", () => go(`product/${button.dataset.detail}`)));
  document.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addToCart(Number(button.dataset.add), 1)));
}

function homePage() {
  const best = read("products").slice(0, 4);
  const config = getSiteConfig();
  const user = currentUser();
  shell(`
    <main>
      <section class="hero" style="--hero-image: url('${config.heroBackground}')">
        <div class="container hero-content">
          <span class="eyebrow">Luxury extrait and eau de parfum</span>
          <h1>${config.heroTitle}</h1>
          <p>${config.heroSubtitle}</p>
          <div class="btn-row">
            <a class="btn" href="#/products">Shop Now</a>
            <a class="btn ghost" href="#/products">Explore Collection</a>
            ${!user ? `<a class="btn ghost" href="#/login">Login</a>` : ``}
          </div>
        </div>
      </section>
      <section class="section container">
        <div class="section-head">
          <div><span class="eyebrow">Best Seller</span><h2>Curated Icons</h2></div>
          <a class="btn ghost" href="#/products">View All</a>
        </div>
        <div class="grid product-grid">${best.map(productCard).join("")}</div>
      </section>
      <section class="section container two-col" id="about">
        <div><span class="eyebrow">About</span><h2>Modern luxury, bottled with restraint.</h2></div>
        <p>Setiap komposisi dirancang untuk terasa bersih, berkelas, dan mudah dikenakan tanpa kehilangan karakter yang meninggalkan kesan.</p>
      </section>
      <section class="section container" id="contact">
        <div class="glass"><span class="eyebrow">Contact</span><h2>Personal scent consultation</h2><p>${config.contactText}</p></div>
      </section>
    </main>
  `);
  bindProductActions();
}

function productsPage() {
  const q = state.search.toLowerCase();
  const products = read("products").filter((p) => [p.name, p.category, p.description].join(" ").toLowerCase().includes(q));
  shell(`
    <main class="section container">
      <div class="section-head">
        <div><span class="eyebrow">Collection</span><h2>Premium Perfume</h2></div>
        <span class="chip">${products.length} products</span>
      </div>
      <div class="grid product-grid">${products.map(productCard).join("") || `<div class="empty">Produk tidak ditemukan.</div>`}</div>
    </main>
  `);
  bindProductActions();
}

function detailPage(id) {
  const product = read("products").find((item) => item.id === Number(id));
  if (!product) return productsPage();
  shell(`
    <main class="section container two-col">
      <img class="detail-img" src="${product.image}" alt="${product.name}" />
      <section>
        <span class="eyebrow">${product.category}</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <p><strong>Fragrance Notes:</strong> ${product.notes}</p>
        <p><strong>Longevity:</strong> ${product.longevity}</p>
        <p><strong>Sillage:</strong> ${product.sillage}</p>
        <div class="option-row">${["5ml", "10ml", "30ml", "50ml"].map((size) => `<button class="${state.selectedSize === size ? "active" : ""}" data-size="${size}">${size}</button>`).join("")}</div>
        <div class="btn-row">
          <button class="btn" data-add="${product.id}">Add To Cart</button>
          <button class="btn ghost" id="buyNow">Buy Now</button>
        </div>
      </section>
    </main>
  `);
  document.querySelectorAll("[data-size]").forEach((button) => button.addEventListener("click", () => { state.selectedSize = button.dataset.size; detailPage(id); }));
  bindProductActions();
  document.getElementById("buyNow").addEventListener("click", () => { addToCart(product.id, 1); go("checkout"); });
}

function favoriteOwnerId() {
  const user = currentUser();
  return user ? user.user_id : 0;
}

function favoritesForCurrentUser() {
  const userId = favoriteOwnerId();
  return read("favorites").filter((item) => Number(item.userId) === Number(userId));
}

function isFavorite(productId) {
  return favoritesForCurrentUser().some((item) => Number(item.productId) === Number(productId));
}

function toggleFavorite(productId) {
  const userId = favoriteOwnerId();
  const favorites = read("favorites");
  const exists = favorites.some((item) => Number(item.userId) === Number(userId) && Number(item.productId) === Number(productId));
  const next = exists
    ? favorites.filter((item) => !(Number(item.userId) === Number(userId) && Number(item.productId) === Number(productId)))
    : [...favorites, { userId, productId, createdAt: new Date().toISOString() }];
  write("favorites", next);
  toast(exists ? "Produk dihapus dari favorit." : "Produk ditambahkan ke favorit.");
  render();
}

function favoritesPage() {
  const productIds = favoritesForCurrentUser().map((item) => Number(item.productId));
  const products = read("products").filter((product) => productIds.includes(Number(product.id)));
  shell(`
    <main class="section container">
      <div class="section-head">
        <div><span class="eyebrow">Favorit</span><h2>Produk Disukai</h2></div>
        <span class="chip">${products.length} produk</span>
      </div>
      <div class="grid product-grid">${products.map(productCard).join("") || `<div class="empty">Belum ada produk favorit.</div>`}</div>
    </main>
  `);
  bindProductActions();
}

function addToCart(productId, qty) {
  const user = currentUser();
  const userId = user ? user.user_id : 0;
  const cart = read("cart");
  const existing = cart.find((item) => item.userId === userId && item.productId === productId);
  if (existing) existing.qty += qty;
  else cart.push({ userId, productId, qty });
  write("cart", cart);
  toast("Produk ditambahkan ke cart.");
  render();
}

function cartItems() {
  const user = currentUser();
  const userId = user ? user.user_id : 0;
  const products = read("products");
  return read("cart").filter((item) => item.userId === userId).map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) })).filter((item) => item.product);
}

function cartPage() {
  const items = cartItems();
  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  shell(`
    <main class="section container cart-layout">
      <section class="glass cart-content">
        <div class="section-head"><div><span class="eyebrow">Cart</span><h2>Your Selection</h2></div></div>
        ${items.length ? `<div class="cart-grid">${items.map((item) => `
          <article class="cart-card">
            <img src="${item.product.image}" alt="${item.product.name}" />
            <div class="cart-card-body">
              <div class="cart-card-top">
                <div>
                  <p class="eyebrow">${item.product.category}</p>
                  <h3>${item.product.name}</h3>
                </div>
                <span class="cart-price">${money(item.product.price)}</span>
              </div>
              <p class="cart-note">${item.product.notes}</p>
              <div class="cart-actions">
                <div class="qty"><button data-dec="${item.productId}">-</button>${item.qty}<button data-inc="${item.productId}">+</button></div>
                <span class="cart-total">${money(item.product.price * item.qty)}</span>
              </div>
            </div>
          </article>
        `).join("")}</div>` : `<div class="empty">Cart masih kosong.</div>`}
      </section>
      <aside class="glass cart-summary">
        <span class="eyebrow">Summary</span>
        <h2>${money(total)}</h2>
        <p>Total belum termasuk ongkir. Checkout akan membuat pesan WhatsApp otomatis.</p>
        <button class="btn" data-route="checkout" ${items.length ? "" : "disabled"}>Checkout</button>
      </aside>
    </main>
  `);
  document.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => updateQty(Number(b.dataset.inc), 1)));
  document.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => updateQty(Number(b.dataset.dec), -1)));
}

function updateQty(productId, delta) {
  const user = currentUser();
  const userId = user ? user.user_id : 0;
  let cart = read("cart").map((item) => item.userId === userId && item.productId === productId ? { ...item, qty: item.qty + delta } : item);
  cart = cart.filter((item) => item.qty > 0);
  write("cart", cart);
  render();
}

function checkoutPage() {
  const items = cartItems();
  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  shell(`
    <main class="section container two-col">
      <form class="glass form" id="checkoutForm">
        <div><span class="eyebrow">Checkout</span><h2>Pesan Via WhatsApp</h2></div>
        <div class="field"><label>Nama</label><input name="name" required value="${currentUser()?.name || ""}" /></div>
        <div class="field"><label>WhatsApp</label><input name="phone" required placeholder="62812..." /></div>
        <div class="field"><label>Alamat</label><textarea name="address" required></textarea></div>
        <div class="field"><label>Catatan</label><textarea name="note"></textarea></div>
        <button class="btn">Pesan Via WhatsApp</button>
      </form>
      <aside class="glass">
        <span class="eyebrow">Order Summary</span>
        ${items.map((item) => `<p>${item.product.name} x ${item.qty} - ${money(item.product.price * item.qty)}</p>`).join("") || "<p>Cart masih kosong.</p>"}
        <h2>${money(total)}</h2>
      </aside>
    </main>
  `);
  document.getElementById("checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!items.length) return toast("Cart masih kosong.");
    const data = Object.fromEntries(new FormData(event.target));
    const orders = read("orders");
    const order = { id: Date.now(), userId: currentUser()?.user_id || 0, customer: data.name, products: items.map((item) => ({ productId: item.productId, name: item.product.name, qty: item.qty, price: item.product.price })), total, status: "pending", date: new Date().toISOString().slice(0, 10) };
    orders.push(order);
    write("orders", orders);
    write("cart", read("cart").filter((item) => item.userId !== (currentUser()?.user_id || 0)));
    const text = `Nama: ${data.name}\nProduk:\n${order.products.map((p) => `- ${p.name} x ${p.qty}`).join("\n")}\nJumlah: ${order.products.reduce((s, p) => s + p.qty, 0)}\nAlamat: ${data.address}\nTotal: ${money(total)}\nCatatan: ${data.note || "-"}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    toast("Order dibuat dan pesan WhatsApp disiapkan.");
    go("dashboard");
  });
}

function authPage(type) {
  const existing = currentUser();
  if ((type === "login" || type === "admin-login") && existing?.login_status) {
    go(existing.role === "admin" ? "admin" : "home");
    return;
  }
  const isLogin = type === "login";
  const isAdminLogin = type === "admin-login";
  const isRegister = type === "register";
  document.getElementById("app").innerHTML = `
    <div class="auth-layout">
      <div class="auth-visual"></div>
      <main class="auth-panel">
        <section class="auth-card">
          <a class="brand" href="#/home">Decane Parfum</a>
          <h2>${isAdminLogin ? "Admin Login" : isLogin ? "Login" : isRegister ? "Register" : "Forgot Password"}</h2>
          <p>${isAdminLogin ? "Masuk sebagai admin untuk mengatur, menambah, mengedit, dan menghapus produk." : isLogin ? "Masuk untuk melanjutkan belanja parfum premium." : isRegister ? "Buat akun customer baru." : "Kami akan mensimulasikan pengiriman reset password."}</p>
          <form class="form" id="authForm">
            ${isRegister ? `<div class="field"><label>Nama Lengkap</label><input name="name" required /></div><div class="field"><label>Username</label><input name="username" required /></div>` : ""}
            <div class="field"><label>Email</label><input type="email" name="email" required value="${isAdminLogin ? "admin@decane.test" : ""}" /></div>
            ${type !== "forgot" ? `<div class="field"><label>Password</label><input type="password" name="password" minlength="8" required /></div>` : ""}
            ${isRegister ? `<div class="field"><label>Konfirmasi Password</label><input type="password" name="confirm" minlength="8" required /></div>` : ""}
            <div class="error" id="authError"></div>
            <button class="btn">${isAdminLogin ? "Login Admin" : isLogin ? "Login" : isRegister ? "Register" : "Kirim Reset Password"}</button>
            ${isLogin ? `<button class="btn ghost" type="button" id="googleLogin">Login with Google</button>` : ""}
          </form>
          <div class="btn-row">
            ${isLogin ? `<a href="#/forgot">Forgot Password</a><a href="#/register">Register</a><a href="#/admin-login">Admin Login</a>` : isAdminLogin ? `<a href="#/login">Customer Login</a>` : `<a href="#/login">Kembali ke Login</a>`}
          </div>
        </section>
      </main>
    </div>
  `;
  document.getElementById("authForm").addEventListener("submit", (event) => handleAuth(event, type));
  const google = document.getElementById("googleLogin");
  if (google) google.addEventListener("click", () => toast("Google login hanya UI prototype."));
}

function handleAuth(event, type) {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target));
  const error = document.getElementById("authError");
  const users = read("users");
  if (type === "forgot") {
    toast("Link reset password berhasil dikirim.");
    return go("login");
  }
  if (type === "register") {
    if (users.some((user) => user.email.toLowerCase() === form.email.toLowerCase())) return error.textContent = "Email sudah terdaftar.";
    if (form.password !== form.confirm) return error.textContent = "Konfirmasi password harus sama.";
    users.push({ id: Date.now(), name: form.name, username: form.username, email: form.email, password: form.password, role: "customer" });
    write("users", users);
    toast("Registrasi berhasil. Silakan login.");
    return go("login");
  }
  const user = users.find((item) => item.email.toLowerCase() === form.email.toLowerCase() && item.password === form.password);
  if (!user) return error.textContent = "Email atau password salah.";
  if (type === "admin-login" && user.role !== "admin") return error.textContent = "Akun ini bukan admin.";
  setUser(user);
  toast("Login berhasil.");
  go(user.role === "admin" ? "admin" : "home");
}

function requireLogin(adminOnly = false) {
  const user = currentUser();
  if (!user || !user.login_status || (adminOnly && user.role !== "admin")) {
    toast(adminOnly ? "Admin only. Silakan login sebagai admin." : "Silakan login terlebih dahulu.");
    go("login");
    return null;
  }
  return user;
}

function userDashboard() {
  const user = requireLogin(false);
  if (!user) return;
  const orders = read("orders").filter((order) => order.userId === user.user_id || order.customer === user.name);
  const activeUser = read("users").find((u) => u.id === user.user_id) || {};
  shell(`
    <main class="dashboard">
      <aside class="sidebar">
        <button class="side-link ${state.userTab === "dashboard" ? "active" : ""}" data-user-tab="dashboard">Dashboard</button>
        <button class="side-link ${state.userTab === "orders" ? "active" : ""}" data-user-tab="orders">Pesanan Saya</button>
        <button class="side-link ${state.userTab === "profile" ? "active" : ""}" data-user-tab="profile">Profil Saya</button>
        <button class="side-link" id="logout">Logout</button>
      </aside>
      <section class="dash-main">
        <span class="eyebrow">Customer Dashboard</span><h2>Halo, ${user.name}</h2>
        ${state.userTab === "dashboard" ? userDashboardSection(orders) : ""}
        ${state.userTab === "orders" ? `<section class="glass"><h3>Pesanan Saya</h3>${orderTable(orders, false)}</section>` : ""}
        ${state.userTab === "profile" ? userProfileSection(activeUser) : ""}
      </section>
    </main>
  `);

  document.querySelectorAll("[data-user-tab]").forEach((button) => button.addEventListener("click", () => {
    state.userTab = button.dataset.userTab;
    userDashboard();
  }));
  document.getElementById("logout").addEventListener("click", logout);
  const profileForm = document.getElementById("profileForm");
  if (profileForm) profileForm.addEventListener("submit", handleProfileSave);
  const avatarInput = document.getElementById("avatarInput");
  if (avatarInput) avatarInput.addEventListener("change", updateAvatarPreview);
}

function userDashboardSection(orders) {
  return `
    <div class="grid metric-grid">
      <div class="metric-card">Total Pesanan<strong>${orders.length}</strong></div>
      <div class="metric-card">Diproses<strong>${orders.filter((o) => ["pending", "paid", "processing", "shipped"].includes(o.status)).length}</strong></div>
      <div class="metric-card">Selesai<strong>${orders.filter((o) => o.status === "completed").length}</strong></div>
    </div>
    <section class="glass" style="margin-top:18px;"><h3>Ringkasan Pesanan</h3><p>${orders.length ? "Lihat detail pesanan Anda dan statusnya di tab Pesanan Saya." : "Belum ada pesanan. Temukan parfum favorit Anda di koleksi kami."}</p></section>
  `;
}

function userProfileSection(user) {
  return `
    <section class="glass profile-panel">
      <div class="profile-header">
        <div class="avatar-wrap"><img src="${user.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"}" alt="${user.name}" /></div>
        <div>
          <span class="eyebrow">Profil Saya</span>
          <h3>${user.name || "Pengguna"}</h3>
          <p>${user.email || "Tidak ada email"}</p>
        </div>
      </div>
      <form class="form" id="profileForm">
        <div class="grid product-grid">
          <div class="field"><label>Nama Lengkap</label><input name="name" value="${user.name || ""}" required /></div>
          <div class="field"><label>Email</label><input type="email" name="email" value="${user.email || ""}" required /></div>
          <div class="field"><label>Foto Profil</label><input type="file" id="avatarInput" accept="image/*" /></div>
          <div class="field"><label>Pratinjau</label><div class="avatar-preview"><img id="avatarPreview" src="${user.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"}" alt="Preview" /></div></div>
        </div>
        <button class="btn" type="submit">Simpan Profil</button>
      </form>
    </section>
  `;
}

async function handleProfileSave(event) {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));
  const existingUser = read("users").find((u) => u.id === currentUser().user_id);
  if (!existingUser) return toast("Gagal menyimpan profil.");
  let avatar = existingUser.avatar || "";
  const fileInput = document.getElementById("avatarInput");
  if (fileInput && fileInput.files.length) {
    avatar = await readFileAsDataURL(fileInput.files[0]);
  }
  const updated = { ...existingUser, name: data.name, email: data.email, avatar };
  write("users", read("users").map((u) => (u.id === updated.id ? updated : u)));
  updateCurrentUser(updated);
  toast("Profil berhasil diperbarui.");
  userDashboard();
}

function updateAvatarPreview(event) {
  const preview = document.getElementById("avatarPreview");
  const file = event.target.files[0];
  if (!file || !preview) return;
  readFileAsDataURL(file).then((src) => preview.src = src);
}

function orderTable(orders, editable) {
  if (!orders.length) return `<div class="empty">Belum ada pesanan.</div>`;
  return `<div class="table-wrap"><table><thead><tr><th>ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders.map((o) => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${money(o.total)}</td><td>${editable ? statusSelect(o) : o.status}</td></tr>`).join("")}</tbody></table></div>`;
}

function statusSelect(order) {
  return `<select data-order-status="${order.id}">${["pending", "paid", "processing", "shipped", "completed"].map((s) => `<option ${order.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>`;
}

function adminPage() {
  const user = requireLogin(true);
  if (!user) return;
  const products = read("products");
  const orders = read("orders");
  const customers = read("users").filter((u) => u.role === "customer");
  const testimonials = read("testimonials");
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  shell(`
    <main class="dashboard">
      <aside class="sidebar">
        ${["dashboard", "products", "categories", "orders", "customers", "testimonials", "banner", "reports", "settings"].map((tab) => `<button class="side-link ${state.adminTab === tab ? "active" : ""}" data-admin-tab="${tab}">${tab[0].toUpperCase() + tab.slice(1)}</button>`).join("")}
        <button class="side-link" id="logout">Logout</button>
      </aside>
      <section class="dash-main">
        <span class="eyebrow">Admin Dashboard</span><h2>${adminTitle()}</h2>
        ${adminContent({ products, orders, customers, revenue, testimonials })}
      </section>
    </main>
  `);
  document.getElementById("logout").addEventListener("click", logout);
  document.querySelectorAll("[data-admin-tab]").forEach((b) => b.addEventListener("click", () => { state.adminTab = b.dataset.adminTab; adminPage(); }));
  bindAdmin();
}

function adminTitle() {
  const map = { dashboard: "Analytics", products: "Produk", categories: "Kategori", orders: "Pesanan", customers: "Pelanggan", testimonials: "Testimoni", banner: "Banner", reports: "Laporan", settings: "Pengaturan" };
  return map[state.adminTab] || "Dashboard";
}

function adminContent(data) {
  if (state.adminTab === "products") return productAdmin(data.products);
  if (state.adminTab === "orders") return `<section class="glass">${orderTable(data.orders, true)}</section>`;
  if (state.adminTab === "customers") return customerAdmin(data.customers, data.orders);
  if (state.adminTab === "categories") return `<section class="glass"><p>${read("categories").map((c) => `<span class="chip">${c}</span>`).join(" ")}</p></section>`;
  if (state.adminTab === "testimonials") return testimonialsAdmin();
  if (state.adminTab === "banner") return bannerAdmin();
  if (state.adminTab === "reports") return reportsAdmin(data.orders, data.revenue);
  if (state.adminTab === "settings") return settingsAdmin();
  return `
    <div class="grid metric-grid">
      <div class="metric-card">Total Revenue<strong>${money(data.revenue)}</strong></div>
      <div class="metric-card">Total Orders<strong>${data.orders.length}</strong></div>
      <div class="metric-card">Total Products<strong>${data.products.length}</strong></div>
      <div class="metric-card">Total Customers<strong>${data.customers.length}</strong></div>
      <div class="metric-card">Total Testimoni<strong>${data.testimonials.length}</strong></div>
    </div>
    <section class="glass" style="margin-top:18px;"><h3>Sales Overview</h3><div class="chart">${[45, 72, 38, 90, 64, 82].map((h) => `<div class="bar" style="height:${h}%"></div>`).join("")}</div></section>
  `;
}

function testimonialsAdmin() {
  const testimonials = read("testimonials");
  return `
    <section class="glass">
      <div class="section-head">
        <div><span class="eyebrow">Testimoni</span><h3>Kelola Ulasan Pelanggan</h3></div>
      </div>
      <form class="form" id="testimonialForm">
        <div class="grid product-grid">
          <div class="field"><label>Nama</label><input name="name" required /></div>
          <div class="field"><label>Rating</label><input type="number" name="rating" min="1" max="5" value="5" required /></div>
        </div>
        <div class="field"><label>Review</label><textarea name="review" required></textarea></div>
        <button class="btn">Simpan Testimoni</button>
      </form>
      <div class="testimonials-list" style="margin-top:18px;">
        ${testimonials.length ? testimonials.map((item) => `<div class="card"><div class="card-head"><strong>${item.name}</strong><span class="chip">${item.rating} ★</span></div><p>${item.review}</p><button class="btn ghost" data-delete-testimonial="${item.id}">Hapus</button></div>`).join("") : `<div class="empty">Belum ada testimoni.</div>`}</div>
    </section>
  `;
}

function bannerAdmin() {
  const config = getSiteConfig();
  return `
    <section class="glass">
      <div class="section-head">
        <div><span class="eyebrow">Banner</span><h3>Pengaturan Hero & Banner</h3></div>
      </div>
      <form class="form" id="bannerForm">
        <div class="field"><label>Judul Hero</label><input name="heroTitle" value="${config.heroTitle}" required /></div>
        <div class="field"><label>Subjudul</label><textarea name="heroSubtitle" required>${config.heroSubtitle}</textarea></div>
        <div class="field"><label>URL Gambar Latar</label><input name="heroBackground" value="${config.heroBackground}" required /></div>
        <div class="field"><label>Teks Kontak</label><input name="contactText" value="${config.contactText}" required /></div>
        <button class="btn">Simpan Banner</button>
      </form>
      <div class="glass" style="margin-top:18px;"><h4>Pratinjau</h4><div class="banner-preview"><strong>${config.heroTitle}</strong><p>${config.heroSubtitle}</p></div></div>
    </section>
  `;
}

function reportsAdmin(orders, revenue) {
  const byStatus = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});
  return `
    <section class="glass">
      <div class="grid metric-grid">
        <div class="metric-card">Total Revenue<strong>${money(revenue)}</strong></div>
        <div class="metric-card">Pesanan Aktif<strong>${orders.filter((o) => o.status !== "completed").length}</strong></div>
        <div class="metric-card">Selesai<strong>${orders.filter((o) => o.status === "completed").length}</strong></div>
      </div>
      <div class="table-wrap" style="margin-top:18px;"><table><thead><tr><th>Status</th><th>Jumlah</th></tr></thead><tbody>
        ${Object.entries(byStatus).map(([status, count]) => `<tr><td>${status}</td><td>${count}</td></tr>`).join("")}
      </tbody></table></div>
    </section>
  `;
}

function settingsAdmin() {
  const config = getSiteConfig();
  return `
    <section class="glass">
      <div class="section-head">
        <div><span class="eyebrow">Settings</span><h3>Pengaturan Situs</h3></div>
      </div>
      <form class="form" id="settingsForm">
        <div class="field"><label>Judul Hero Default</label><input name="heroTitle" value="${config.heroTitle}" required /></div>
        <div class="field"><label>Subjudul Default</label><textarea name="heroSubtitle" required>${config.heroSubtitle}</textarea></div>
        <div class="field"><label>Kontak Pendek</label><input name="contactText" value="${config.contactText}" required /></div>
        <button class="btn">Simpan Pengaturan</button>
      </form>
    </section>
  `;
}

function productAdmin(products) {
  const term = state.adminProductSearch.toLowerCase();
  const visibleProducts = products.filter((product) => [product.name, product.category, product.description, product.notes].join(" ").toLowerCase().includes(term));
  return `
    <form class="glass form" id="productForm">
      <input type="hidden" name="id" />
      <div class="section-head" style="margin-bottom: 0;">
        <div><span class="eyebrow">Product Management</span><h3 id="productFormTitle">Tambah Produk</h3></div>
        <button class="btn ghost" type="button" id="resetProductForm">Reset Form</button>
      </div>
      <div class="grid product-grid">
        <div class="field"><label>Nama Produk</label><input name="name" required /></div>
        <div class="field"><label>Kategori</label><input name="category" required /></div>
        <div class="field"><label>Harga</label><input type="number" name="price" required /></div>
        <div class="field"><label>Stok</label><input type="number" name="stock" required /></div>
        <div class="field"><label>Rating</label><input type="number" name="rating" min="1" max="5" step="0.1" value="4.8" required /></div>
        <div class="field"><label>Longevity</label><input name="longevity" value="6-8 jam" required /></div>
        <div class="field"><label>Sillage</label><input name="sillage" value="Moderate" required /></div>
      </div>
      <div class="field"><label>Image URL</label><input name="image" required value="${productImages[0]}" /></div>
      <div class="field"><label>Fragrance Notes</label><input name="notes" required placeholder="Top notes, heart notes, base notes" /></div>
      <div class="field"><label>Description</label><textarea name="description" required></textarea></div>
      <button class="btn">Tambah / Simpan Produk</button>
    </form>
    <section class="glass" style="margin-top:18px;">
      <div class="admin-tools">
        <input class="search" id="adminSearch" placeholder="Cari produk" value="${state.adminProductSearch}" />
        <span class="chip">${visibleProducts.length} produk</span>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead><tbody id="adminProducts">
      ${visibleProducts.map((p) => `<tr><td>${p.name}</td><td>${p.category}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><button class="icon-btn" data-edit="${p.id}">Edit</button> <button class="icon-btn" data-delete="${p.id}">Hapus</button></td></tr>`).join("") || `<tr><td colspan="5">Produk tidak ditemukan.</td></tr>`}
      </tbody></table></div>
    </section>
  `;
}

function customerAdmin(customers, orders) {
  return `<section class="glass"><div class="table-wrap"><table><thead><tr><th>Nama</th><th>Email</th><th>Total Order</th></tr></thead><tbody>${customers.map((c) => `<tr><td>${c.name}</td><td>${c.email}</td><td>${orders.filter((o) => o.userId === c.id).length}</td></tr>`).join("")}</tbody></table></div></section>`;
}

function bindAdmin() {
  document.querySelectorAll("[data-order-status]").forEach((select) => select.addEventListener("change", () => {
    const orders = read("orders").map((order) => order.id === Number(select.dataset.orderStatus) ? { ...order, status: select.value } : order);
    write("orders", orders);
    toast("Status pesanan diperbarui.");
  }));
  const form = document.getElementById("productForm");
  if (form) form.addEventListener("submit", saveProduct);
  const search = document.getElementById("adminSearch");
  if (search) search.addEventListener("input", (event) => { state.adminProductSearch = event.target.value; adminPage(); });
  const reset = document.getElementById("resetProductForm");
  if (reset && form) reset.addEventListener("click", () => {
    form.reset();
    form.elements.id.value = "";
    document.getElementById("productFormTitle").textContent = "Tambah Produk";
  });
  const testimonialForm = document.getElementById("testimonialForm");
  if (testimonialForm) testimonialForm.addEventListener("submit", saveTestimonial);
  const bannerForm = document.getElementById("bannerForm");
  if (bannerForm) bannerForm.addEventListener("submit", saveBannerConfig);
  const settingsForm = document.getElementById("settingsForm");
  if (settingsForm) settingsForm.addEventListener("submit", saveSettingsConfig);
  document.querySelectorAll("[data-delete-testimonial]").forEach((button) => button.addEventListener("click", () => deleteTestimonial(Number(button.dataset.deleteTestimonial))));
  document.querySelectorAll("[data-delete]").forEach((b) => b.addEventListener("click", () => {
    if (!confirm("Hapus produk ini dari katalog?")) return;
    write("products", read("products").filter((p) => p.id !== Number(b.dataset.delete)));
    toast("Produk dihapus.");
    adminPage();
  }));
  document.querySelectorAll("[data-edit]").forEach((b) => b.addEventListener("click", () => {
    const p = read("products").find((item) => item.id === Number(b.dataset.edit));
    Object.keys(p).forEach((key) => { if (form.elements[key]) form.elements[key].value = p[key]; });
    document.getElementById("productFormTitle").textContent = `Edit Produk: ${p.name}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));
}

function saveProduct(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const products = read("products");
  const payload = { id: data.id ? Number(data.id) : Date.now(), name: data.name, category: data.category, price: Number(data.price), stock: Number(data.stock), image: data.image, rating: Number(data.rating), description: data.description, notes: data.notes, longevity: data.longevity, sillage: data.sillage };
  const index = products.findIndex((p) => p.id === payload.id);
  if (index >= 0) products[index] = payload;
  else products.push(payload);
  write("products", products);
  toast("Produk tersimpan.");
  adminPage();
}

function saveTestimonial(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const testimonials = read("testimonials");
  testimonials.push({ id: Date.now(), name: data.name, review: data.review, rating: Number(data.rating) });
  write("testimonials", testimonials);
  toast("Testimoni tersimpan.");
  adminPage();
}

function saveBannerConfig(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  saveSiteConfig({ ...getSiteConfig(), heroTitle: data.heroTitle, heroSubtitle: data.heroSubtitle, heroBackground: data.heroBackground, contactText: data.contactText });
  toast("Pengaturan banner tersimpan.");
  adminPage();
}

function saveSettingsConfig(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  saveSiteConfig({ ...getSiteConfig(), heroTitle: data.heroTitle, heroSubtitle: data.heroSubtitle, contactText: data.contactText });
  toast("Pengaturan situs tersimpan.");
  adminPage();
}

function deleteTestimonial(id) {
  if (!confirm("Hapus testimoni ini?")) return;
  write("testimonials", read("testimonials").filter((item) => item.id !== id));
  toast("Testimoni dihapus.");
  adminPage();
}

function simplePage(kind) {
  const content = {
    about: ["About Decane", "Decane Parfum merayakan aroma premium yang modern, tenang, dan berkesan."],
    contact: ["Contact", "Tim Decane Parfum siap membantu rekomendasi aroma, ukuran, dan pengiriman."]
  }[kind];
  shell(`<main class="section container"><div class="glass"><span class="eyebrow">Decane Parfum</span><h2>${content[0]}</h2><p>${content[1]}</p></div></main>`);
}

function render() {
  const { name, param } = route();
  if (name === "home" || name === "") return homePage();
  if (name === "products") return productsPage();
  if (name === "product") return detailPage(param);
  if (name === "favorites") return favoritesPage();
  if (name === "cart") return cartPage();
  if (name === "checkout") return checkoutPage();
  if (["login", "admin-login", "register", "forgot"].includes(name)) return authPage(name);
  if (name === "dashboard") return userDashboard();
  if (name === "admin") return adminPage();
  if (["about", "contact"].includes(name)) return simplePage(name);
  return homePage();
}

initDb();
window.addEventListener("hashchange", render);
if (!location.hash) location.hash = "#/login";
render();
