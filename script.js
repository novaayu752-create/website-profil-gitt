const tombolSalam = document.getElementById("tombolSalam");
const pesan = document.getElementById("pesan");
const jumlahSapaEl = document.getElementById("jumlahSapa");

const daftarSapaan = [
  "Halo! Selamat datang di halaman profil RPL! 🚀",
  "Wih, diklik lagi! Semangat ngoding dan push ke GitHub! 💻",
  "Mantap! Terus eksplorasi HTML, CSS, dan JavaScript ya! ⚡",
  "Salam hangat dari calon developer masa depan! ✨"
];

const ikonPartikel = ["🚀", "✨", "💻", "⚡", "🔥", "🎉"];
let indeks = 0;
let totalKlik = 0;

function luncurkanPartikel(x, y) {
  for (let i = 0; i < 8; i++) {
    const el = document.createElement("span");
    el.className = "partikel";
    el.textContent = ikonPartikel[Math.floor(Math.random() * ikonPartikel.length)];

    const dx = (Math.random() - 0.5) * 180 + "px";
    const dy = (Math.random() - 0.8) * 160 + "px";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--dx", dx);
    el.style.setProperty("--dy", dy);

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

tombolSalam.addEventListener("click", (e) => {
  totalKlik++;
  jumlahSapaEl.textContent = totalKlik;

  pesan.textContent = daftarSapaan[indeks];
  pesan.classList.add("tampil");
  indeks = (indeks + 1) % daftarSapaan.length;

  luncurkanPartikel(e.clientX, e.clientY);
});