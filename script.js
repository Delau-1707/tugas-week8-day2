const formKegiatan = document.querySelector(".form-kegiatan");
const inputKegiatan = document.getElementById("input-kegiatan");
const daftarKegiatan = document.getElementById("daftar-kegiatan");

let kumpulanKegiatan = [];

formKegiatan.addEventListener("submit", function (e) {
  e.preventDefault();

  const namaKegiatan = inputKegiatan.value.trim();

  if (namaKegiatan === "") {
    alert("Nama kegiatan tidak boleh kosong!");
    return;
  }

  const liBaru = document.createElement("li");
  liBaru.textContent = namaKegiatan;
  daftarKegiatan.appendChild(liBaru);

  inputKegiatan.value = "";

  kumpulanKegiatan.push(namaKegiatan);
  localStorage.setItem("catatanSantri", JSON.stringify(kumpulanKegiatan));
});

const dataTersimpan = localStorage.getItem("catatanSantri");

if (dataTersimpan) {
  kumpulanKegiatan = JSON.parse(dataTersimpan);

  kumpulanKegiatan.forEach(function (kegiatan) {
    const liLama = document.createElement("li");
    liLama.textContent = kegiatan;

    daftarKegiatan.appendChild(liLama);
  });
}
