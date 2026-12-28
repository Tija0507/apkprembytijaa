// 1. LINK CSV GOOGLE SHEETS KAMU
const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRdZ9yj5XXNoerU4WflHUJqj0zP5Bga6X392Yr5mf9xMaoAEW8O3FB9f0uKzC-ZOv-6fox782yTDyV5/pub?gid=0&single=true&output=csv";

// 2. NOMOR WHATSAPP ADMIN (format 62...)
const ADMIN_WA = "6285731292816";

// Data cadangan lengkap (tetap tampil walau Google Sheets sedang lambat/gagal dimuat)
const FALLBACK_PRODUCTS = [
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 minggu", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 1 bulan", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 bulan", harga: 28000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Semiprivate 1 bulan", harga: 30000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Private akun 1 bulan", harga: 154000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM (PRIVATE)", badge: "", paket: "1 tahun (gar 6 bln)", harga: 5000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM (PRIVATE)", badge: "", paket: "Lifetime (gar 6 bln)", harga: 6000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "WETV VIP", badge: "", paket: "Sharing 6u 1 bulan", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "WETV VIP", badge: "", paket: "Private 1 bulan", harga: 33000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 1 minggu (8u)", harga: 10000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 1 bulan (8u)", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 1 bulan (6u anti limit)", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 5 bulan", harga: 50000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "AMAZON PRIME VIDEO", badge: "", paket: "Sharing 4u 1 bulan", harga: 7000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "AMAZON PRIME VIDEO", badge: "", paket: "Private 1 bulan", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DRAMABOX PREMIUM", badge: "", paket: "Sharing 1 bulan", harga: 17000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "HBO MAX PREMIUM", badge: "", paket: "Sharing 1 bln Basic (3u)", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "HBO MAX PREMIUM", badge: "", paket: "Sharing 1 bln Ultimate", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "", paket: "1 bln Basic Sharing", harga: 16000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "", paket: "1 bln Standar Sharing", harga: 20000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "", paket: "1 bln Basic Private", harga: 33000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "BSTATION PREMIUM", badge: "", paket: "Sharing 1 bulan", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIDIO PLATINUM", badge: "", paket: "Mobile Sharing 1 bln", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIDIO PLATINUM", badge: "", paket: "Mobile Private 1 bln", harga: 28000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "", paket: "1 bln Invite (Famplan)", harga: 7000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "", paket: "Famhead (invite 5 org)", harga: 9000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "", paket: "Go Sharing 1 bulan", harga: 18000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "", paket: "Plus Sharing 1 bulan", harga: 28000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "", paket: "7 Hari Private", harga: 10000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "", paket: "7 Hari Private Pro (2 dev)", harga: 17000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "", paket: "1 Bulan Sharing", harga: 18000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "", paket: "1 Bulan Private", harga: 25000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "", paket: "1 Bulan Private Pro (2 dev)", harga: 30000, status: "Tersedia" },
  { kategori: "AI", nama_app: "GEMINI AI", badge: "", paket: "1 Bulan (invite email)", harga: 8000, status: "Tersedia" },
  { kategori: "AI", nama_app: "GEMINI AI", badge: "", paket: "1 Tahun (via invite)", harga: 14000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI PREMIUM", badge: "", paket: "Sharing 1 bulan", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI PREMIUM", badge: "", paket: "Private 1 bulan", harga: 24000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "1 Bulan", harga: 2000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "6 Bulan (gar 3 bln)", harga: 5000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "1 Tahun", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "Member Edu (Lifetime)", harga: 12000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "SPOTIFY PREMIUM", badge: "", paket: "Famplan/Indplan 1 bln", harga: 18000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "SPOTIFY PREMIUM", badge: "", paket: "Indplan 2 bln (no gar)", harga: 13000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "MEITU PREMIUM", badge: "", paket: "7 Hari Private", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "ALIGHT MOTION", badge: "", paket: "1 tahun private (gar 6 bln)", harga: 5000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "APPLE MUSIC", badge: "", paket: "Via Invite 1 bulan", harga: 8000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "APPLE MUSIC", badge: "", paket: "Famhead 1 bulan", harga: 11000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "DAZZCAM PRO (iOS)", badge: "", paket: "Lifetime (gar 6 bln)", harga: 12000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "MELOLO", badge: "", paket: "1 bulan sharing", harga: 13000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "PICSART PRO", badge: "", paket: "7 Hari", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "REMINI PRO", badge: "", paket: "7 Hari", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "WINK PREMIUM", badge: "", paket: "7 Hari (Android/iOS)", harga: 8000, status: "Tersedia" }
];

const GUIDE_DATA = {
  chatgpt: { caption: "Perbedaan Paket Go • Plus • Pro", src: "panduan-chatgpt.jpg", alt: "Perbedaan Paket ChatGPT" },
  canva: { caption: "Perbedaan Paket Canva Pro", src: "panduan-canva.jpg", alt: "Perbedaan Paket Canva" },
  spotify: { caption: "Perbedaan Paket Spotify Premium", src: "panduan-spotify.jpg", alt: "Perbedaan Paket Spotify" },
  capcut: { caption: "Perbedaan Paket CapCut Pro", src: "panduan-capcut.jpg", alt: "Perbedaan Paket CapCut" },
  nonton: { caption: "Perbedaan Paket Nonton (Sharing vs Private)", src: "panduan-nonton.jpg", alt: "Perbedaan Paket Nonton" }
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
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else { inQuotes = !inQuotes; }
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
    headers.forEach((h, i) => { obj[h] = values[i] || ""; });
    obj.harga = Number(String(obj.harga || "0").replace(/[^0-9]/g, "")) || 0;
    return obj;
  }).filter(item => item.nama_app && item.paket);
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
      const safeName = String(pkg.nama_app || "").replace(/'/g, "");
      const safePaket = String(pkg.paket || "").replace(/'/g, "");
      return `
        <div class="package-row">
          <div>
            <div class="package-name">${pkg.paket}</div>
            <div class="package-price">${formatRp(pkg.harga)}</div>
          </div>
          <button class="add-btn" ${isOut ? "disabled" : `onclick="addToCart('${safeName}','${safePaket}',${pkg.harga})"`}>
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

window.addToCart = function(nama_app, paket, harga) {
  cart.push({ nama_app, paket, harga: Number(harga) || 0 });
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

async function initApp() {
  // Tampilkan data cadangan langsung supaya layar tidak kosong
  allProducts = FALLBACK_PRODUCTS;
  renderCatalog();

  // Pasang semua tombol & interaksi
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
  if (searchInput) searchInput.addEventListener("input", renderCatalog);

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
      if (imgEl) { imgEl.src = item.src; imgEl.alt = item.alt; }
    });
  });

  const hamburgerBtn = document.getElementById("hamburgerBtn");
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => {
      const navLinks = document.getElementById("navLinks");
      if (navLinks) navLinks.classList.toggle("open");
    });
  }

  // Ambil harga terbaru dari Google Sheets di belakang layar
  if (GOOGLE_SHEET_CSV_URL) {
    try {
      const res = await fetch(GOOGLE_SHEET_CSV_URL, { cache: "no-store" });
      if (res.ok) {
        const csv = await res.text();
        const parsed = parseCSV(csv);
        if (parsed.length > 0) {
          allProducts = parsed;
          renderCatalog();
        }
      }
    } catch (err) {
      // Tetap pakai data cadangan
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
