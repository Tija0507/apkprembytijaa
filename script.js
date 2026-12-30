// NOMOR WHATSAPP ADMIN (format 62...)
const ADMIN_WA = "6285731292816";

// Jam operasional: tutup 00.00 - 07.59 WIB, buka kembali 08.00 WIB
const CLOSE_HOUR = 0;
const OPEN_HOUR = 8;

// Aplikasi yang mendukung toggle Android / iOS (+Rp 2.000)
const IOS_SURCHARGE_APPS = ["MEITU", "WINK PREMIUM"];

const ALL_PRODUCTS = [
  // ================= STREAMING (LAMA + UPDATE HARGA & PAKET BARU) =================
  { kategori: "Streaming", nama_app: "IQIYI PREMIUM", badge: "Update", paket: "Sharing 1 bulan", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI PREMIUM", badge: "Update", paket: "Anti limit 1 bulan", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI PREMIUM", badge: "Update", paket: "Sharing 1 tahun", harga: 20000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI PREMIUM", badge: "Update", paket: "Private 1 bulan", harga: 33000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "IQIYI STANDAR", badge: "Baru", paket: "Sharing 1 bulan", harga: 7500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI STANDAR", badge: "Baru", paket: "Sharing 3 bulan", harga: 10500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI STANDAR", badge: "Baru", paket: "Sharing 1 tahun", harga: 13500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "IQIYI STANDAR", badge: "Baru", paket: "Private 1 bulan", harga: 24000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 profil - 1 day", harga: 3000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 profil - 2 day", harga: 5500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 profil - 3 day", harga: 7000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 profil - 7 day", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "1 user 1 profil - 1 month", harga: 28000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 2 profil - 1 day", harga: 3000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 2 profil - 2 day", harga: 5000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 2 profil - 3 day", harga: 6000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 2 profil - 7 day", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "2 user 2 profil - 1 month", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Semi private - 7 day", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Semi private - 1 month", harga: 30000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "NETFLIX PREMIUM", badge: "Best Seller", paket: "Private account - 1 month", harga: 135000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Sharing 1 bulan", harga: 2000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Sharing 3 bulan", harga: 3500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Sharing 6 bulan", harga: 4500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Sharing 1 tahun", harga: 5000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Private 1 bulan", harga: 3000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Private 3 bulan", harga: 4500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Private 6 bulan", harga: 5500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Private 1 tahun", harga: 6000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIU PREMIUM", badge: "Update", paket: "Private Lifetime", harga: 8000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "WETV VIP", badge: "Update", paket: "Sharing 1 Month 6user", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "WETV VIP", badge: "Update", paket: "Sharing 1 Month 3user", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "WETV VIP", badge: "Update", paket: "Sharing 3 Months", harga: 17000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "WETV VIP", badge: "Update", paket: "Sharing 1 Year", harga: 35000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "WETV VIP", badge: "Update", paket: "Private 1 Month", harga: 33000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 1 minggu (8u)", harga: 10000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 1 bulan (8u)", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 1 bulan (6u anti limit)", harga: 18000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DISNEY+ PLAN PREMIUM", badge: "", paket: "1p 5 bulan", harga: 50000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "AMAZON PRIME VIDEO", badge: "", paket: "Sharing 4u 1 bulan", harga: 7000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "AMAZON PRIME VIDEO", badge: "", paket: "Private 1 bulan", harga: 13000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "DRAMABOX PREMIUM", badge: "Update", paket: "Sharing 1 month", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "DRAMABOX PREMIUM", badge: "Update", paket: "Sharing 1 tahun", harga: 27000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "HBO MAX PREMIUM", badge: "Update", paket: "Sharing Standar 1 month", harga: 14000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "HBO MAX PREMIUM", badge: "Update", paket: "Sharing Ultimate 1 month (8u)", harga: 16000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "HBO MAX PREMIUM", badge: "Update", paket: "Sharing Ultimate 1 month (5u)", harga: 22000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "HBO MAX PREMIUM", badge: "Update", paket: "Private Std 1 month", harga: 38000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "Update", paket: "Basic sharing 8 users 1 month", harga: 15500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "Update", paket: "Basic sharing 1 month", harga: 17000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "Update", paket: "Standard sharing 8 users 1 month", harga: 16500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "Update", paket: "Standard sharing 1 month", harga: 20000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "LOKLOK PREMIUM", badge: "Update", paket: "Private 1 month basic", harga: 33000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "BSTATION PREMIUM", badge: "Update", paket: "Share 1 month", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "BSTATION PREMIUM", badge: "Update", paket: "Share 1 year", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "BSTATION PREMIUM", badge: "Update", paket: "Private 1 month", harga: 34000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "VIDIO PLATINUM", badge: "Update", paket: "Mobile sharing 1 bulan", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIDIO PLATINUM", badge: "Update", paket: "Mobile private 1 bulan", harga: 21000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIDIO PLATINUM", badge: "Update", paket: "All dev sharing 1 bulan", harga: 23000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "VIDIO PLATINUM", badge: "Update", paket: "All dev private 1 bulan", harga: 43000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "MELOLO", badge: "Update", paket: "1 bulan sharing", harga: 13000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "MELOLO", badge: "Update", paket: "1 bulan private", harga: 26000, status: "Tersedia" },

  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "1 bulan invite", harga: 7000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Famhead 1 bulan (invite 5 org)", harga: 9000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Family plan 1 bulan (acc b)", harga: 5000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Family plan 2 bulan (acc b)", harga: 6000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Individual plan 1 bulan (acc b)", harga: 7000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Individual plan 2 bulan (acc b)", harga: 10500, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Individual plan 3 bulan (acc b renew)", harga: 15000, status: "Tersedia" },
  { kategori: "Streaming", nama_app: "YOUTUBE PREMIUM", badge: "Update", paket: "Individual plan 3 bulan (acc b no renew)", harga: 20000, status: "Tersedia" },

  // ================= AI (UPDATE HARGA) =================
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "Update", paket: "Plus Sharing 7 day", harga: 17000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "Update", paket: "Plus Sharing 1 month", harga: 22000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "Update", paket: "Plus Sharing 1 month (5u)", harga: 27000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "Update", paket: "Go Sharing 7 days", harga: 9000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "Update", paket: "Go Sharing 1 month", harga: 17000, status: "Tersedia" },
  { kategori: "AI", nama_app: "CHATGPT PREMIUM", badge: "Update", paket: "Go Sharing 3 month", harga: 27000, status: "Tersedia" },

  { kategori: "AI", nama_app: "GEMINI AI", badge: "Update", paket: "Invite email 1 bulan", harga: 8000, status: "Tersedia" },
  { kategori: "AI", nama_app: "GEMINI AI", badge: "Update", paket: "Invite email 3 bulan", harga: 11000, status: "Tersedia" },
  { kategori: "AI", nama_app: "GEMINI AI", badge: "Update", paket: "Invite email 1 tahun", harga: 14000, status: "Tersedia" },

  // ================= EDITING (LAMA + UPDATE HARGA) =================
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "Update", paket: "Sharing 7 day", harga: 7000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "Update", paket: "Private 7 day", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "Update", paket: "Sharing 1 bulan", harga: 18000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "Update", paket: "Private 1 bulan", harga: 25000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CAPCUT PRO", badge: "Update", paket: "Private 1 bulan Pro indplan (2 dev)", harga: 30000, status: "Tersedia" },

  { kategori: "Editing", nama_app: "MEITU", badge: "iOS +2rb", paket: "Sharing 7 hari", harga: 6000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "MEITU", badge: "iOS +2rb", paket: "Sharing 1 bulan", harga: 11000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "MEITU", badge: "iOS +2rb", paket: "Private 7 hari", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "MEITU", badge: "iOS +2rb", paket: "Private 1 bulan", harga: 19000, status: "Tersedia" },

  { kategori: "Editing", nama_app: "WINK PREMIUM", badge: "iOS +2rb", paket: "7 day", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "WINK PREMIUM", badge: "iOS +2rb", paket: "14 day", harga: 17000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "WINK PREMIUM", badge: "iOS +2rb", paket: "1 month", harga: 23000, status: "Tersedia" },

  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "1 Bulan", harga: 2000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "6 Bulan (gar 3 bln)", harga: 5000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "1 Tahun", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "CANVA PRO", badge: "", paket: "Member Edu (Lifetime)", harga: 12000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "ALIGHT MOTION", badge: "", paket: "1 tahun private (gar 6 bln)", harga: 5000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "DAZZCAM PRO (iOS)", badge: "", paket: "Lifetime (gar 6 bln)", harga: 12000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "PICSART PRO", badge: "", paket: "7 Hari", harga: 8000, status: "Tersedia" },
  { kategori: "Editing", nama_app: "REMINI PRO", badge: "", paket: "7 Hari", harga: 8000, status: "Tersedia" },

  // ================= MUSIK (UPDATE HARGA) =================
  { kategori: "Musik", nama_app: "APPLE MUSIC", badge: "Update", paket: "Via invite andro/ios 1 bulan", harga: 8000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "APPLE MUSIC", badge: "Update", paket: "Famp/inv 3 bulan", harga: 17000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "APPLE MUSIC", badge: "Update", paket: "Famhead 1 bulan (akun seller)", harga: 12000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "APPLE MUSIC", badge: "Update", paket: "Indplan andro 1 month", harga: 11000, status: "Tersedia" },

  { kategori: "Musik", nama_app: "SPOTIFY PREMIUM", badge: "Update", paket: "Indplan 1 bulan", harga: 18000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "SPOTIFY PREMIUM", badge: "Update", paket: "Indplan 3 bulan (fw)", harga: 37000, status: "Tersedia" },
  { kategori: "Musik", nama_app: "SPOTIFY PREMIUM", badge: "Update", paket: "Famplan 3 bulan", harga: 41000, status: "Tersedia" },

  // ================= PRODUKTIF/TOOLS (BARU) =================
  { kategori: "Produktif/Tools", nama_app: "ZOOM PRO PRIVATE", badge: "Baru", paket: "100 peserta - 14 hari", harga: 8000, status: "Tersedia" },
  { kategori: "Produktif/Tools", nama_app: "ZOOM PRO PRIVATE", badge: "Baru", paket: "100 peserta - 1 bulan", harga: 16000, status: "Tersedia" },

  { kategori: "Produktif/Tools", nama_app: "GETCONTACT PREMIUM", badge: "Baru", paket: "Cek nomor (per nomor)", harga: 1000, status: "Tersedia" },
  { kategori: "Produktif/Tools", nama_app: "GETCONTACT PREMIUM", badge: "Baru", paket: "Jasa tag nomor (per tag)", harga: 1000, status: "Tersedia" },
  { kategori: "Produktif/Tools", nama_app: "GETCONTACT PREMIUM", badge: "Baru", paket: "1 bulan", harga: 7000, status: "Tersedia" },

  // ================= KEBSOS IG & TT (BARU) =================
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — FOLLOWERS INDO", badge: "No Refill", paket: "100 followers", harga: 10000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — FOLLOWERS INDO", badge: "No Refill", paket: "200 followers", harga: 13000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — FOLLOWERS INDO", badge: "No Refill", paket: "300 followers", harga: 17000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — FOLLOWERS INDO", badge: "No Refill", paket: "400 followers", harga: 20000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — FOLLOWERS INDO", badge: "No Refill", paket: "500 followers", harga: 24000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — FOLLOWERS INDO", badge: "No Refill", paket: "Paket 1000 followers", harga: 39000, status: "Tersedia" },

  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — LIKE INDO", badge: "No Refill", paket: "100 like", harga: 10000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — LIKE INDO", badge: "No Refill", paket: "200 like", harga: 14000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — LIKE INDO", badge: "No Refill", paket: "300 like", harga: 17000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — LIKE INDO", badge: "No Refill", paket: "400 like", harga: 21000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — LIKE INDO", badge: "No Refill", paket: "500 like", harga: 24000, status: "Tersedia" },

  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Followers 100", harga: 12000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Followers 200", harga: 18000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Followers 300", harga: 23000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Followers 400", harga: 29000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Followers 500", harga: 35000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Like 100", harga: 6000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Like 200", harga: 7000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Like 300", harga: 8000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Like 400", harga: 9000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS TIKTOK — MIX LUAR", badge: "No Refill", paket: "Like 500", harga: 10000, status: "Tersedia" },

  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "No Refill", paket: "100 followers", harga: 10000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "No Refill", paket: "200 followers", harga: 13000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "No Refill", paket: "300 followers", harga: 17000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "No Refill", paket: "400 followers", harga: 20000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "No Refill", paket: "500 followers", harga: 24000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "Paket", paket: "Paket 500 followers", harga: 26000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — FOLLOWERS INDO", badge: "Paket", paket: "Paket 1000 followers", harga: 39000, status: "Tersedia" },

  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — LIKE INDO", badge: "No Refill", paket: "100 like", harga: 10000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — LIKE INDO", badge: "No Refill", paket: "200 like", harga: 13000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — LIKE INDO", badge: "No Refill", paket: "300 like", harga: 16000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — LIKE INDO", badge: "No Refill", paket: "400 like", harga: 20000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — LIKE INDO", badge: "No Refill", paket: "500 like", harga: 24000, status: "Tersedia" },

  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Followers 100", harga: 10000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Followers 200", harga: 13000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Followers 300", harga: 17000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Followers 400", harga: 20000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Followers 500", harga: 24000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Like 100", harga: 7000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Like 200", harga: 8000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Like 300", harga: 10000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Like 400", harga: 12000, status: "Tersedia" },
  { kategori: "KEBSOS IG & TT", nama_app: "KEBSOS IG — MIX LUAR", badge: "No Refill", paket: "Like 500", harga: 14000, status: "Tersedia" }
];

const GUIDE_DATA = {
  chatgpt: { caption: "Perbedaan Paket Go • Plus • Pro", src: "panduan-chatgpt.jpg", alt: "Perbedaan Paket ChatGPT" },
  canva: { caption: "Perbedaan Paket Canva Pro", src: "panduan-canva.jpg", alt: "Perbedaan Paket Canva" },
  spotify: { caption: "Perbedaan Paket Spotify Premium", src: "panduan-spotify.jpg", alt: "Perbedaan Paket Spotify" },
  capcut: { caption: "Perbedaan Paket CapCut Pro", src: "panduan-capcut.jpg", alt: "Perbedaan Paket CapCut" },
  nonton: { caption: "Perbedaan Paket Nonton (Sharing vs Private)", src: "panduan-nonton.jpg", alt: "Perbedaan Paket Nonton" }
};

let cart = [];
let activeCategory = "Semua";
let appPlatformChoice = {}; // { [nama_app]: "Android" | "iOS" }

const formatRp = (num) => "Rp " + Number(num || 0).toLocaleString("id-ID");

function isStoreClosedNow() {
  const hour = new Date().getHours();
  return hour >= CLOSE_HOUR && hour < OPEN_HOUR;
}

function supportsIosSurcharge(appName) {
  return IOS_SURCHARGE_APPS.includes(String(appName || "").toUpperCase());
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const keyword = (document.getElementById("searchInput")?.value || "").toLowerCase();
  const filtered = ALL_PRODUCTS.filter(p => {
    const matchCat = activeCategory === "Semua" || p.kategori === activeCategory;
    const matchKey = p.nama_app.toLowerCase().includes(keyword) || p.paket.toLowerCase().includes(keyword);
    return matchCat && matchKey;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty-cart">Aplikasi tidak ditemukan.</p>`;
    return;
  }

  const grouped = {};
  filtered.forEach(item => {
    if (!grouped[item.nama_app]) grouped[item.nama_app] = { badge: item.badge, items: [] };
    grouped[item.nama_app].items.push(item);
  });

  grid.innerHTML = Object.entries(grouped).map(([appName, data]) => {
    const isIosCapable = supportsIosSurcharge(appName);
    const chosenPlatform = appPlatformChoice[appName] || "Android";
    const surcharge = isIosCapable && chosenPlatform === "iOS" ? 2000 : 0;

    const platformToggle = isIosCapable ? `
      <div class="device-toggle-row">
        <span>Login:</span>
        <div class="device-toggle-btns">
          <button type="button" class="dev-btn ${chosenPlatform === "Android" ? "active" : ""}" onclick="setAppPlatform('${appName}','Android')">Android</button>
          <button type="button" class="dev-btn ${chosenPlatform === "iOS" ? "active" : ""}" onclick="setAppPlatform('${appName}','iOS')">iOS (+2rb)</button>
        </div>
      </div>
    ` : "";

    const rows = data.items.map(pkg => {
      const isOut = (pkg.status || "").toLowerCase() === "habis";
      const finalPrice = Number(pkg.harga || 0) + surcharge;
      const safeCat = pkg.kategori.replace(/'/g, "");
      const safeName = pkg.nama_app.replace(/'/g, "");
      const safePaket = pkg.paket.replace(/'/g, "");
      const platformLabel = isIosCapable ? chosenPlatform : "";
      const noteHtml = surcharge > 0
        ? `<div class="package-note">Sudah termasuk login iOS +Rp 2.000</div>`
        : (isIosCapable ? `<div class="package-note">Login iOS +Rp 2.000</div>` : "");

      return `
        <div class="package-row">
          <div>
            <div class="package-name">${pkg.paket}</div>
            <div class="package-price">${formatRp(finalPrice)}</div>
            ${noteHtml}
          </div>
          <button type="button" class="add-btn" ${isOut ? "disabled" : `onclick="addToCart('${safeCat}','${safeName}','${safePaket}',${finalPrice},'${platformLabel}')"`}>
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
        ${platformToggle}
        <div class="package-list">${rows}</div>
      </article>
    `;
  }).join("");
}

window.setAppPlatform = function(appName, platform) {
  appPlatformChoice[appName] = platform;
  renderCatalog();
};

function openCartModal(nama_app, paket, platform) {
  const modal = document.getElementById("cartModal");
  const desc = document.getElementById("cartModalDesc");
  const platText = platform ? ` [${platform}]` : "";
  if (desc) desc.textContent = `${nama_app}${platText} (${paket}) sudah masuk ke keranjang 🩵`;
  if (modal) modal.classList.add("open");
}

window.addToCart = function(kategori, nama_app, paket, harga, platform = "") {
  cart.push({ kategori, nama_app, paket, harga: Number(harga) || 0, platform });
  renderCart();
  openCartModal(nama_app, paket, platform);
};

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  renderCart();
};

function hasCanvaInCart() {
  return cart.some(item => String(item.nama_app || "").toUpperCase().includes("CANVA"));
}

function hasYoutubeInCart() {
  return cart.some(item => String(item.nama_app || "").toUpperCase().includes("YOUTUBE"));
}

function hasStreamingInCart() {
  return cart.some(item => String(item.kategori || "").toLowerCase() === "streaming");
}

function validateCheckout(showReason = false) {
  const name = (document.getElementById("buyerName")?.value || "").trim();
  const canvaEmail = (document.getElementById("canvaEmail")?.value || "").trim();
  const ytEmail = (document.getElementById("youtubeEmail")?.value || "").trim();
  const device = (document.getElementById("deviceType")?.value || "").trim();
  const agreed = Boolean(document.getElementById("agreeSnk")?.checked);
  const btn = document.getElementById("checkoutWaBtn");
  const msgEl = document.getElementById("checkoutValidationMsg");

  const needCanva = hasCanvaInCart();
  const needYoutube = hasYoutubeInCart();
  const needStream = hasStreamingInCart();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const reasons = [];
  if (cart.length === 0) reasons.push("Pilih minimal 1 paket terlebih dahulu.");
  if (!name) reasons.push("Isi nama pemesan.");
  if (needCanva && !emailRegex.test(canvaEmail)) reasons.push("Wajib isi email Canva yang valid.");
  if (needYoutube && !emailRegex.test(ytEmail)) reasons.push("Wajib isi email baru yang valid untuk YouTube.");
  if (needStream && device.length < 3) reasons.push("Wajib tulis tipe HP lengkap untuk aplikasi Streaming.");
  if (!agreed) reasons.push("Centang persetujuan bahwa Anda akan membaca S&K yang diberi admin.");

  if (btn) btn.disabled = reasons.length > 0;
  if (msgEl) {
    const shouldShow = showReason || Boolean(name || canvaEmail || ytEmail || device || agreed);
    msgEl.textContent = shouldShow && reasons.length > 0 ? reasons[0] : "";
  }
  return reasons.length === 0;
}

function buildOrderMessage() {
  const name = (document.getElementById("buyerName")?.value || "").trim() || "-";
  const canvaEmail = (document.getElementById("canvaEmail")?.value || "").trim();
  const ytEmail = (document.getElementById("youtubeEmail")?.value || "").trim();
  const device = (document.getElementById("deviceType")?.value || "").trim();
  const needCanva = hasCanvaInCart();
  const needYoutube = hasYoutubeInCart();
  const needStream = hasStreamingInCart();

  let total = 0;
  const listText = cart.map(item => {
    total += item.harga;
    const platInfo = item.platform ? ` - ${item.platform}` : "";
    return `• ${item.nama_app} (${item.paket}${platInfo}) — ${formatRp(item.harga)}`;
  }).join("\n");

  const extraLines = [];
  if (needCanva) extraLines.push(`Email Canva: ${canvaEmail || "-"}`);
  if (needYoutube) extraLines.push(`Email Baru (YouTube): ${ytEmail || "-"}`);
  if (needStream) extraLines.push(`Tipe HP: ${device || "-"}`);

  const closedLine = isStoreClosedNow()
    ? "\nCatatan: Dikirim saat jam tutup (00.00–08.00 WIB), mohon diproses dan dibalas mulai pukul 08.00 WIB ya."
    : "";

  return [
    "Permisi admin *Aplikasi Premium by Tijaa* 🩵",
    "Mohon bantuannya untuk pemesanan ini, izin cek ketersediaan stok terlebih dahulu sebelum melakukan pembayaran ya:",
    "",
    listText,
    `Total Pemesanan: ${formatRp(total)}`,
    "",
    `Nama: ${name}`,
    ...extraLines,
    `Konfirmasi: Saya akan membaca S&K yang diberikan admin 🩵${closedLine}`,
    "Catatan S&K: Siap patuhi S&K admin (garansi berlaku jika ikut S&K; pelanggaran = no garansi; kendala dari pembeli setelah diproses = no refund) 🩵"
  ].join("\n");
}

function renderCart() {
  const cartEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const navCount = document.getElementById("navCartCount");
  const floatCount = document.getElementById("floatCartCount");

  if (navCount) navCount.textContent = cart.length;
  if (floatCount) floatCount.textContent = cart.length;

  if (cartEl && totalEl) {
    if (cart.length === 0) {
      cartEl.innerHTML = `<p class="empty-cart">Keranjang masih kosong. Yuk pilih aplikasi favoritmu di atas!</p>`;
      totalEl.textContent = "Rp 0";
    } else {
      let total = 0;
      cartEl.innerHTML = cart.map((item, idx) => {
        total += item.harga;
        const platBadge = item.platform ? ` [${item.platform}]` : "";
        return `
          <div class="cart-item-row">
            <div>
              <strong>${item.nama_app}</strong>${platBadge} — ${item.paket}<br>
              <small style="color: var(--blue); font-weight:600;">${formatRp(item.harga)}</small>
            </div>
            <button type="button" class="remove-btn" onclick="removeFromCart(${idx})">Hapus</button>
          </div>
        `;
      }).join("");
      totalEl.textContent = formatRp(total);
    }
  }

  document.getElementById("canvaFieldGroup")?.classList.toggle("show", hasCanvaInCart());
  document.getElementById("youtubeFieldGroup")?.classList.toggle("show", hasYoutubeInCart());
  document.getElementById("streamingFieldGroup")?.classList.toggle("show", hasStreamingInCart());
  validateCheckout(false);
}

function initOperatingHours() {
  const closed = isStoreClosedNow();
  const pill = document.getElementById("heroStatusPill");
  if (pill) {
    pill.textContent = closed ? "Tutup • Buka 08.00 WIB" : "Buka • 08.00–24.00 WIB";
    pill.classList.toggle("closed", closed);
  }

  const inlineAlert = document.getElementById("closedNoticeInline");
  if (inlineAlert) inlineAlert.style.display = closed ? "block" : "none";

  const closedModal = document.getElementById("closedModal");
  if (closed && closedModal) closedModal.classList.add("open");

  document.getElementById("closeModalViewPriceBtn")?.addEventListener("click", () => {
    closedModal?.classList.remove("open");
    document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
  });
}

function initApp() {
  renderCatalog();
  renderCart();
  initOperatingHours();

  const cartModal = document.getElementById("cartModal");
  document.getElementById("continueShoppingBtn")?.addEventListener("click", () => {
    cartModal?.classList.remove("open");
  });
  document.getElementById("goCheckoutBtn")?.addEventListener("click", () => {
    cartModal?.classList.remove("open");
    document.getElementById("keranjang-section")?.scrollIntoView({ behavior: "smooth" });
  });
  cartModal?.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.classList.remove("open");
  });

  ["buyerName", "canvaEmail", "youtubeEmail", "deviceType"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", () => validateCheckout(true));
  });
  document.getElementById("agreeSnk")?.addEventListener("change", () => validateCheckout(true));

  document.getElementById("checkoutWaBtn")?.addEventListener("click", () => {
    if (!validateCheckout(true)) return;
    const message = buildOrderMessage();
    window.open(`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`, "_blank");
  });

  document.getElementById("copyOrderBtn")?.addEventListener("click", async () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong! Tambahkan paket dulu ya.");
      return;
    }
    const text = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(text);
      alert("Format pesanan berhasil disalin 🩵");
    } catch (err) {
      alert("Gagal menyalin otomatis, silakan gunakan tombol Checkout via WhatsApp.");
    }
  });

  document.getElementById("searchInput")?.addEventListener("input", renderCatalog);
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

  document.getElementById("hamburgerBtn")?.addEventListener("click", () => {
    document.getElementById("navLinks")?.classList.toggle("open");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
