const tombolSalam = document.getElementById("tombolSalam");
const pesan = document.getElementById("pesan");

const daftarSapaan = [
  "Halo! Semangat terus belajar web development dan Git-nya! 🚀",
  "Hai! Jangan lupa commit rutin dengan pesan yang jelas di Git ya! 💻",
  "Salam dari anak RPL! Konsistensi kecil setiap hari bikin jago. 🌱"
];

let indeks = 0;

tombolSalam.addEventListener("click", () => {
  pesan.textContent = daftarSapaan[indeks];
  pesan.classList.add("tampil");
  indeks = (indeks + 1) % daftarSapaan.length;
});