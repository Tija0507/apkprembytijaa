// 1. LINK CSV GOOGLE SHEETS KAMU
const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRdZ9yj5XXNoerU4WflHUJqj0zP5Bga6X392Yr5mf9xMaoAEW8O3FB9f0uKzC-ZOv-6fox782yTDyV5/pub?gid=0&single=true&output=csv";

// 2. NOMOR WHATSAPP ADMIN (format 62...)
const ADMIN_WA = "6285731292816";

// Data cadangan jika Google Sheets sedang gagal dimuat
const FALLBACK_PRODUCTS = [
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 minggu", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 1 bulan", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 bulan", harga: 28000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Semiprivate 1 bulan", harga: 30000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Private akun 1 bulan", harga: 154000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "1 Bulan", harga: 2000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "6 Bulan (gar 3 bln)", harga: 5000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "1 Tahun", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "Member Edu (Lifetime)", harga: 12000, status: "Tersedia" }
];

// Panduan & Perbedaan Paket (Tab Gambar .jpg)
const GUIDE_DATA = {
  chatgpt: {
    caption: "Perbedaan Paket Go • Plus • Pro",
    src: "panduan-chatgpt.jpg",
    alt: "Perbedaan Paket ChatGPT"
  },
  canva: {
    caption: "Perbedaan Paket Canva Pro",
    src: "panduan-canva.jpg",
    alt: "Perbedaan Paket Canva"
  },
  spotify: {
    caption: "Perbedaan Paket Spotify Premium",
    src: "panduan-spotify.jpg",
    alt: "Perbedaan Paket Spotify"
  },
  capcut: {
    caption: "Perbedaan Paket CapCut Pro",
    src: "panduan-capcut.jpg",
    alt: "Perbedaan Paket CapCut"
  },
  nonton: {
    caption: "Perbedaan Paket Nonton (Sharing vs Private)",
    src: "panduan-nonton.jpg",
    alt: "Perbedaan Paket Nonton"
  }
};

let allProducts = [];
let cart = [];
let activeCategory = "Semua";

const formatRp = (num) => "Rp " + Number(num || 0).toLocaleString("id-ID");

function splitCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = splitCSVLine(lines[0]).map(h => h.toLowerCase());

  return lines.slice(1).map(line => {
    const values = splitCSVLine(line);
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] || "";
    });
    const cleanPrice = String(obj.harga || "0").replace(/[^0-9]/g, "");
    obj.harga = Number(cleanPrice) || 0;
    return obj;
  }).filter(item => item.nama_app && item.paket);
}

async function loadProducts() {
  if (!GOOGLE_SHEET_CSV_URL) {
    allProducts = FALLBACK_PRODUCTS;
    renderCatalog();
    return;
  }
  try {
    const res = await fetch(GOOGLE_SHEET_CSV_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Gagal memuat CSV");
    const csv = await res.text();
    const parsed = parseCSV(csv);
    allProducts = parsed.length ? parsed : FALLBACK_PRODUCTS;
    renderCatalog();
  } catch (err) {
    console.warn("Gagal mengambil data Google Sheets, memakai data cadangan:", err);
    allProducts = FALLBACK_PRODUCTS;
    renderCatalog();
  }
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;
  const searchEl = document.getElementById("searchInput");
  const keyword = searchEl ? searchEl.value.toLowerCase() : "";

  const filtered = allProducts.filter(p => {
    const matchCat = activeCategory === "Semua" || (p.kategori || "").toLowerCase() === activeCategory.toLowerCase();
    const matchKey = (p.nama_app || "").toLowerCase().includes(keyword) || (p.paket || "").toLowerCase().includes(keyword);
    return matchCat && matchKey;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty-cart">Aplikasi tidak ditemukan.</p>`;
    return;
  }

  const grouped = {};
  filtered.forEach(item => {
    if (!grouped[item.nama_app]) {
      grouped[item.nama_app] = { badge: item.badge, items: [] };
    }
    grouped[item.nama_app].items.push(item);
  });

  grid.innerHTML = Object.entries(grouped).map(([appName, data]) => {
    const rows = data.items.map(pkg => {
      const isOut = (pkg.status || "").toLowerCase() === "habis";
      const encoded = encodeURIComponent(JSON.stringify(pkg));
      return `
        <div class="package-row">
          <div>
            <div class="package-name">${pkg.paket}</div>
            <div class="package-price">${formatRp(pkg.harga)}</div>
          </div>
          <button class="add-btn" ${isOut ? "disabled" : `onclick="addToCart('${encoded}')"`}>
            ${isOut ? "Habis" : "+ Tambah"}
          </button>
        </div>
      `;
    }).join("");

    return `
      <article class="app-card">
        <div class="app-card-header">
          <h3 class="app-title">${appName}</h3>
          ${data.badge ? `<span class="app-badge">${data.badge}</span>` : ""}
        </div>
        <div class="package-list">${rows}</div>
      </article>
    `;
  }).join("");
}

window.addToCart = function(encodedItem) {
  const item = JSON.parse(decodeURIComponent(encodedItem));
  cart.push(item);
  renderCart();
};

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  renderCart();
};

function renderCart() {
  const cartEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const navCount = document.getElementById("navCartCount");
  const floatCount = document.getElementById("floatCartCount");

  if (navCount) navCount.textContent = cart.length;
  if (floatCount) floatCount.textContent = cart.length;
  if (!cartEl || !totalEl) return;

  if (cart.length === 0) {
    cartEl.innerHTML = `<p class="empty-cart">Keranjang masih kosong. Yuk pilih aplikasi favoritmu di atas!</p>`;
    totalEl.textContent = "Rp 0";
    return;
  }

  let total = 0;
  cartEl.innerHTML = cart.map((item, idx) => {
    total += item.harga;
    return `
      <div class="cart-item-row">
        <div>
          <strong>${item.nama_app}</strong> — ${item.paket}<br>
          <small style="color: var(--blue); font-weight:600;">${formatRp(item.harga)}</small>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${idx})">Hapus</button>
      </div>
    `;
  }).join("");

  totalEl.textContent = formatRp(total);
}

const checkoutBtn = document.getElementById("checkoutWaBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong! Tambahkan paket dulu ya.");
      return;
    }
    const name = document.getElementById("buyerName").value.trim() || "-";
    const note = document.getElementById("buyerNote").value.trim() || "-";
    let total = 0;
    const listText = cart.map((item, i) => {
      total += item.harga;
      return `${i + 1}. ${item.nama_app} (${item.paket}) - ${formatRp(item.harga)}`;
    }).join("\n");

    const message = `Halo admin *Aplikasi Premium by Tijaa*, saya mau order:\n\n${listText}\n\n*Total: ${formatRp(total)}*\nNama: ${name}\nCatatan: ${note}`;
    window.open(`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`, "_blank");
  });
}

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", renderCatalog);
}

document.querySelectorAll("#categoryTabs .tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#categoryTabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderCatalog();
  });
});

document.querySelectorAll("#guideTabs .tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#guideTabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const item = GUIDE_DATA[btn.dataset.guide];
    if (!item) return;

    const captionEl = document.getElementById("guideCaption");
    const imgEl = document.getElementById("guideImage");
    if (captionEl) captionEl.textContent = item.caption;
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
    }
  });
});

const hamburgerBtn = document.getElementById("hamburgerBtn");
if (hamburgerBtn) {
  hamburgerBtn.addEventListener("click", () => {
    const navLinks = document.getElementById("navLinks");
    if (navLinks) navLinks.classList.toggle("open");
  });
}

loadProducts();
