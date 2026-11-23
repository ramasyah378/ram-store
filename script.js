// GANTI nomor di bawah dengan nomor WhatsApp bisnis kamu.
// Gunakan format internasional tanpa tanda +, spasi, atau strip. Contoh: 6281234567890
const WHATSAPP_NUMBER = "6289652863930";

const modal = document.getElementById("order-modal");
const packageName = document.getElementById("selected-package");
const packagePrice = document.getElementById("selected-price");
const nameInput = document.getElementById("customer-name");
const noteInput = document.getElementById("customer-note");
const checkoutButton = document.getElementById("checkout-btn");
let currentOrder = null;

const rupiah = amount => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(amount);

function openOrder(name, price) {
  currentOrder = { name, price };
  packageName.textContent = name;
  packagePrice.textContent = rupiah(price);
  nameInput.value = "";
  noteInput.value = "";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  nameInput.focus();
}
function closeOrder() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".choose-btn").forEach(button => {
  button.addEventListener("click", () => {
    openOrder(button.dataset.package, Number(button.dataset.price));
  });
});

document.getElementById("close-modal").addEventListener("click", closeOrder);
modal.addEventListener("click", event => {
  if (event.target === modal) closeOrder();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeOrder();
});

checkoutButton.addEventListener("click", () => {
  if (!currentOrder) return;
  if (!/^62\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    alert("Nomor WhatsApp belum diatur. Buka script.js lalu ganti WHATSAPP_NUMBER dengan nomor bisnis kamu, diawali 62.");
    return;
  }
  const customerName = nameInput.value.trim() || "Pelanggan";
  const note = noteInput.value.trim();
  const message = [
    "Halo RAM STORE, saya ingin konsultasi dan konfirmasi layanan.",
    "",
    `Nama: ${customerName}`,
    `Paket: ${currentOrder.name}`,
    `Harga: ${rupiah(currentOrder.price)}`,
    note ? `Catatan: ${note}` : "",
    "",
    "Mohon info ketersediaan dan ketentuan layanan yang berlaku. Terima kasih."
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
