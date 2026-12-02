// ==============================================
// POT — WEBSITE SATU PRODUK
// 1) Ganti nomor WhatsApp.
// 2) Ubah informasi produk pada bagian PRODUCT.
// 3) Simpan model 3D sebagai models/produk-utama.glb
// ==============================================

const WHATSAPP_NUMBER = "62 895-4298-80201"; // Ganti dengan nomor WhatsApp kamu

// EDIT INFORMASI PRODUK DI BAGIAN INI
const PRODUCT = {
  name: "Pot Anyaman Tali Goni",
  description: "Pot tali goni merupakan pot tanaman dengan desain natural yang dibuat menggunakan lilitan tali goni. Memiliki tampilan sederhana, unik, dan estetik sehingga cocok digunakan sebagai dekorasi rumah, meja kerja, maupun teras. Perpaduan warna alami tali goni memberikan kesan hangat dan rustic yang membuat ruangan terlihat lebih asri dan menarik.",
  category: "Pot Hias Bunga",
  material: "Tali Goni",
  size: "Ukuran produk",
  price: "Hubungi untuk harga",
  model: "models/produk-utama.glb"
};

document.getElementById("productName").textContent = PRODUCT.name;
document.getElementById("productDescription").textContent = PRODUCT.description;
document.getElementById("productCategory").textContent = PRODUCT.category;
document.getElementById("productMaterial").textContent = PRODUCT.material;
document.getElementById("productSize").textContent = PRODUCT.size;
document.getElementById("productPrice").textContent = PRODUCT.price;

const viewer = document.getElementById("mainViewer");
viewer.src = PRODUCT.model;
document.querySelectorAll(".story-card model-viewer").forEach(model => {
  model.src = PRODUCT.model;
});

function makeWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const orderMessage = `Halo POT, saya tertarik dengan ${PRODUCT.name}. Saya ingin bertanya tentang harga dan cara pemesanannya.`;
document.getElementById("orderBtn").href = makeWhatsAppLink(orderMessage);
document.getElementById("contactBtn").href = makeWhatsAppLink("Halo POT, saya ingin bertanya tentang produk yang ditawarkan.");

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
