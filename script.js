// ===============================
// D'Bites Simple (WA Preorder)
// ===============================

// GANTI nomor WA Business kamu di sini
// Format: 62xxxxxxxxxxx (tanpa +, tanpa spasi)
const WHATSAPP_NUMBER = "6285183388925";

const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));

function waUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatDate(iso) {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  return `${d}-${m}-${y}`;
}

function openWA(message) {
  window.open(waUrl(message), "_blank", "noopener,noreferrer");
}

// year
$("#year").textContent = new Date().getFullYear();

// auto-fill item from menu "Pesan"
const itemField = $("#itemField");
$$("button[data-order]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.dataset.order;
    itemField.value = item;
    document
      .querySelector("#preorder")
      .scrollIntoView({ behavior: "smooth", block: "start" });
    itemField.focus();
  });
});

// form submit -> WA
$("#preorderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);

  const name = fd.get("name") || "-";
  const phone = fd.get("phone") || "-";
  const item = fd.get("item") || "-";
  const qty = fd.get("qty") || "1";
  const date = formatDate(fd.get("date"));
  const method = fd.get("method") || "-";
  const address = fd.get("address") || "-";
  const notes = fd.get("notes") || "-";

  const msg = `Halo D'Bites 👋
Aku mau pre-order ya.

Nama: ${name}
No. HP: ${phone}
Menu: ${item}
Jumlah (box): ${qty}
Tanggal: ${date}
Metode: ${method}
Alamat: ${address}
Catatan: ${notes}

Terima kasih!`;

  openWA(msg);
});

// quick chat
$("#quickChat").addEventListener("click", () => {
  const msg = `Halo D'Bites
Aku mau tanya / order ya.

Nama:
Menu:
Jumlah (box):
Tanggal:
Metode (Delivery/Pick-up):
Alamat (jika delivery):
Catatan:

Terima kasih!`;
  openWA(msg);
});
