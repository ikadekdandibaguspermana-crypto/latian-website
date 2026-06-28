/* ====================================================================
   LATIHAN.JS — Logika "Petualangan Belajar"
   ====================================================================
   File ini berisi SEMUA logika JavaScript. Dibagi jadi beberapa
   BAGIAN besar (cari kata "BAGIAN" untuk lompat ke tiap bagian):

     BAGIAN 1 - State global & navigasi antar halaman
     BAGIAN 2 - Halaman Nama (form submit)
     BAGIAN 3 - Halaman Menu (pilih game)
     BAGIAN 4 - Game Mewarnai
     BAGIAN 5 - Game Matematika
     BAGIAN 6 - Game Sains
     BAGIAN 7 - Halaman Hasil & "Main Lagi"
     BAGIAN 8 - Inisialisasi (kode yang jalan saat halaman dimuat)

   Catatan: logika di file ini TIDAK diubah dari versi sebelumnya.
   Hanya tampilan (HTML/CSS) yang diperbarui.
   ==================================================================== */


/* ====================================================================
   BAGIAN 1 — STATE GLOBAL & NAVIGASI ANTAR HALAMAN
   ==================================================================== */

const state = {
  namaPemain: "Teman",
  gameTerakhir: null,
};

function tampilkanHalaman(idHalaman) {
  const semuaHalaman = document.querySelectorAll(".halaman");

  semuaHalaman.forEach((halaman) => {
    halaman.classList.remove("aktif");
  });

  const halamanTujuan = document.getElementById(idHalaman);
  if (halamanTujuan) {
    halamanTujuan.classList.add("aktif");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const tombol = event.target.closest("[data-kembali]");
  if (tombol) {
    const tujuan = tombol.getAttribute("data-kembali");
    tampilkanHalaman(`halaman-${tujuan}`);
  }
});


/* ====================================================================
   BAGIAN 2 — HALAMAN NAMA (form submit)
   ==================================================================== */

const formNama = document.getElementById("form-nama");
const inputNama = document.getElementById("input-nama");
const elemenSapaan = document.getElementById("sapaan-nama");

formNama.addEventListener("submit", (event) => {
  event.preventDefault();

  const namaDiketik = inputNama.value.trim();

  if (namaDiketik !== "") {
    state.namaPemain = namaDiketik;
  }

  elemenSapaan.textContent = state.namaPemain;

  tampilkanHalaman("halaman-menu");
});


/* ====================================================================
   BAGIAN 3 — HALAMAN MENU (pilih game)
   ==================================================================== */

const semuaKartuGame = document.querySelectorAll(".kartu-game");

semuaKartuGame.forEach((kartu) => {
  kartu.addEventListener("click", () => {
    const pilihanGame = kartu.dataset.game;

    if (pilihanGame === "mewarnai") {
      tampilkanHalaman("halaman-mewarnai");
      mulaiGameMewarnai();
    } else if (pilihanGame === "matematika") {
      tampilkanHalaman("halaman-matematika");
      mulaiGameMatematika();
    } else if (pilihanGame === "sains") {
      tampilkanHalaman("halaman-sains");
      mulaiGameSains();
    }
  });
});


/* ====================================================================
   BAGIAN 4 — GAME MEWARNAI
   ==================================================================== */

const daftarWarnaPalet = [
  { nama: "Merah",  kode: "#F25C5C" },
  { nama: "Oranye", kode: "#FF9F45" },
  { nama: "Kuning", kode: "#FFC857" },
  { nama: "Hijau",  kode: "#4CC38A" },
  { nama: "Biru",   kode: "#3FA7F5" },
  { nama: "Ungu",   kode: "#8E5CF7" },
  { nama: "Pink",   kode: "#FF7AA8" },
  { nama: "Coklat", kode: "#A9744F" },
  { nama: "Hitam",  kode: "#3A3A3A" },
];

const daftarGambarMewarnai = [
  {
    namaGambar: "Rumah Mungil",
    svg: `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <rect class="area-warna" data-id="langit" x="0" y="0" width="200" height="140" fill="#EAF6FF" />
        <rect class="area-warna" data-id="tanah" x="0" y="140" width="200" height="60" fill="#DDEFD0" />
        <polygon class="area-warna" data-id="atap" points="30,90 100,40 170,90" fill="#C97B4A" />
        <rect class="area-warna" data-id="dinding" x="45" y="90" width="110" height="80" fill="#F4E3C1" />
        <rect class="area-warna" data-id="pintu" x="90" y="125" width="22" height="45" fill="#8A5A33" />
        <rect class="area-warna" data-id="jendelaKiri" x="58" y="105" width="22" height="22" fill="#A6D8FF" />
        <rect class="area-warna" data-id="jendelaKanan" x="120" y="105" width="22" height="22" fill="#A6D8FF" />
        <circle class="area-warna" data-id="matahari" cx="165" cy="30" r="18" fill="#FFD966" />
        <line x1="101" y1="125" x2="101" y2="170" stroke="#5C3A1E" stroke-width="2" />
        <line x1="58" y1="116" x2="80" y2="116" stroke="#fff" stroke-width="2" />
        <line x1="69" y1="105" x2="69" y2="127" stroke="#fff" stroke-width="2" />
      </svg>`,
  },
  {
    namaGambar: "Bunga Matahari",
    svg: `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <rect class="area-warna" data-id="langit" x="0" y="0" width="200" height="200" fill="#EAF6FF" />
        <rect class="area-warna" data-id="batang" x="95" y="120" width="10" height="70" fill="#5FAE63" />
        <ellipse class="area-warna" data-id="daunKiri" cx="75" cy="150" rx="22" ry="10" fill="#6FC36F" transform="rotate(-20 75 150)" />
        <ellipse class="area-warna" data-id="daunKanan" cx="125" cy="150" rx="22" ry="10" fill="#6FC36F" transform="rotate(20 125 150)" />
        <g data-id="kelopak">
          <polygon class="area-warna" data-id="kelopak1" points="100,40 112,75 88,75" fill="#FFD23F" />
          <polygon class="area-warna" data-id="kelopak2" points="100,110 112,75 88,75" fill="#FFD23F" />
          <polygon class="area-warna" data-id="kelopak3" points="65,75 100,87 100,63" fill="#FFD23F" />
          <polygon class="area-warna" data-id="kelopak4" points="135,75 100,87 100,63" fill="#FFD23F" />
        </g>
        <circle class="area-warna" data-id="pusatBunga" cx="100" cy="75" r="20" fill="#A9744F" />
      </svg>`,
  },
  {
    namaGambar: "Ikan Lucu",
    svg: `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <rect class="area-warna" data-id="air" x="0" y="0" width="200" height="200" fill="#D6F0FA" />
        <circle class="area-warna" data-id="gelembung1" cx="150" cy="40" r="6" fill="#fff" />
        <circle class="area-warna" data-id="gelembung2" cx="165" cy="60" r="4" fill="#fff" />
        <ellipse class="area-warna" data-id="badan" cx="100" cy="110" rx="55" ry="38" fill="#FF9F45" />
        <polygon class="area-warna" data-id="ekor" points="155,110 190,85 190,135" fill="#FF7AA8" />
        <polygon class="area-warna" data-id="siripAtas" points="90,75 110,75 100,50" fill="#FFC857" />
        <circle data-id="mataLuar" cx="70" cy="100" r="10" fill="#fff" />
        <circle data-id="mataDalam" cx="68" cy="100" r="5" fill="#3A3A3A" />
      </svg>`,
  },
];

let indeksGambarSaatIni = 0;
let warnaAktif = daftarWarnaPalet[0].kode;

const elemenPaletWarna = document.getElementById("palet-warna");
const elemenKanvasMewarnai = document.getElementById("kanvas-mewarnai");
const tombolAcakGambar = document.getElementById("tombol-acak-gambar");
const tombolBersihkan = document.getElementById("tombol-bersihkan");

function bangunPaletWarna() {
  elemenPaletWarna.innerHTML = "";

  daftarWarnaPalet.forEach((warna, indeks) => {
    const tombolWarna = document.createElement("button");
    tombolWarna.type = "button";
    tombolWarna.className = "tombol-warna";
    tombolWarna.style.backgroundColor = warna.kode;
    tombolWarna.setAttribute("aria-label", `Warna ${warna.nama}`);
    tombolWarna.title = warna.nama;

    if (indeks === 0) {
      tombolWarna.classList.add("dipilih");
    }

    tombolWarna.addEventListener("click", () => {
      warnaAktif = warna.kode;

      document.querySelectorAll(".tombol-warna").forEach((t) => {
        t.classList.remove("dipilih");
      });
      tombolWarna.classList.add("dipilih");
    });

    elemenPaletWarna.appendChild(tombolWarna);
  });
}

function tampilkanGambarMewarnai() {
  const gambarTerpilih = daftarGambarMewarnai[indeksGambarSaatIni];
  elemenKanvasMewarnai.innerHTML = gambarTerpilih.svg;

  const semuaArea = elemenKanvasMewarnai.querySelectorAll(".area-warna");
  semuaArea.forEach((area) => {
    area.addEventListener("click", () => {
      area.setAttribute("fill", warnaAktif);
    });
  });
}

function mulaiGameMewarnai() {
  if (elemenPaletWarna.children.length === 0) {
    bangunPaletWarna();
  }

  indeksGambarSaatIni = Math.floor(Math.random() * daftarGambarMewarnai.length);

  tampilkanGambarMewarnai();
}

tombolAcakGambar.addEventListener("click", () => {
  if (daftarGambarMewarnai.length > 1) {
    let indeksBaru;
    do {
      indeksBaru = Math.floor(Math.random() * daftarGambarMewarnai.length);
    } while (indeksBaru === indeksGambarSaatIni);

    indeksGambarSaatIni = indeksBaru;
  }
  tampilkanGambarMewarnai();
});

tombolBersihkan.addEventListener("click", () => {
  tampilkanGambarMewarnai();
});


/* ====================================================================
   BAGIAN 5 — GAME MATEMATIKA
   ==================================================================== */

const TOTAL_SOAL_MATEMATIKA = 10;

let skorMatematika = 0;
let nomorSoalMatematika = 1;
let jawabanBenarMatematika = 0;

const elemenSkorMatematika = document.getElementById("skor-matematika");
const elemenNomorSoalMatematika = document.getElementById("nomor-soal-matematika");
const elemenTeksSoalMatematika = document.getElementById("teks-soal-matematika");
const elemenPilihanMatematika = document.getElementById("pilihan-matematika");
const elemenPesanMatematika = document.getElementById("pesan-matematika");

function angkaAcak(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function acakArray(array) {
  const hasil = [...array];
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }
  return hasil;
}

function buatSoalMatematika() {
  const daftarOperator = ["+", "-", "x"];
  const operator = daftarOperator[angkaAcak(0, daftarOperator.length - 1)];

  let angka1, angka2, jawabanBenar;

  if (operator === "+") {
    angka1 = angkaAcak(1, 200);
    angka2 = angkaAcak(5, 200);
    jawabanBenar = angka1 + angka2;
  } else if (operator === "-") {
    angka1 = angkaAcak(1, 200);
    angka2 = angkaAcak(5, angka1);
    jawabanBenar = angka1 - angka2;
  } else {
    angka1 = angkaAcak(5, 100);
    angka2 = angkaAcak(1, 100);
    jawabanBenar = angka1 * angka2;
  }

  return {
    teks: `${angka1} ${operator} ${angka2} = ?`,
    jawabanBenar: jawabanBenar,
  };
}

function buatPilihanJawaban(jawabanBenar) {
  const himpunanPilihan = new Set([jawabanBenar]);

  while (himpunanPilihan.size < 4) {
    let geseran = angkaAcak(-5, 5);
    if (geseran === 0) geseran = 1;

    const calonPilihan = jawabanBenar + geseran;

    if (calonPilihan >= 0) {
      himpunanPilihan.add(calonPilihan);
    }
  }

  return acakArray([...himpunanPilihan]);
}

function tampilkanSoalMatematika() {
  const soal = buatSoalMatematika();
  const pilihanJawaban = buatPilihanJawaban(soal.jawabanBenar);

  elemenTeksSoalMatematika.textContent = soal.teks;
  elemenNomorSoalMatematika.textContent = `${nomorSoalMatematika} / ${TOTAL_SOAL_MATEMATIKA}`;
  elemenPesanMatematika.textContent = "\u00A0";

  elemenPilihanMatematika.innerHTML = "";

  pilihanJawaban.forEach((angkaPilihan) => {
    const tombolPilihan = document.createElement("button");
    tombolPilihan.type = "button";
    tombolPilihan.className = "tombol-pilihan";
    tombolPilihan.textContent = angkaPilihan;

    tombolPilihan.addEventListener("click", () => {
      prosesJawabanMatematika(tombolPilihan, angkaPilihan, soal.jawabanBenar);
    });

    elemenPilihanMatematika.appendChild(tombolPilihan);
  });
}

function prosesJawabanMatematika(tombolDiklik, angkaPilihan, jawabanBenar) {
  const semuaTombolPilihan = elemenPilihanMatematika.querySelectorAll(".tombol-pilihan");
  semuaTombolPilihan.forEach((t) => (t.disabled = true));

  if (angkaPilihan === jawabanBenar) {
    tombolDiklik.classList.add("benar");
    elemenPesanMatematika.textContent = "Benar! Kerja bagus! 🎉";
    elemenPesanMatematika.style.color = "var(--hijau-tua)";
    skorMatematika += 10;
    jawabanBenarMatematika += 1;
  } else {
    tombolDiklik.classList.add("salah");
    elemenPesanMatematika.textContent = `Belum tepat. Jawaban: ${jawabanBenar}`;
    elemenPesanMatematika.style.color = "var(--merah-lembut)";

    semuaTombolPilihan.forEach((t) => {
      if (Number(t.textContent) === jawabanBenar) {
        t.classList.add("benar");
      }
    });
  }

  elemenSkorMatematika.textContent = skorMatematika;

  setTimeout(() => {
    if (nomorSoalMatematika >= TOTAL_SOAL_MATEMATIKA) {
      tampilkanHasil("matematika", skorMatematika, jawabanBenarMatematika, TOTAL_SOAL_MATEMATIKA);
    } else {
      nomorSoalMatematika += 1;
      tampilkanSoalMatematika();
    }
  }, 1200);
}

function mulaiGameMatematika() {
  skorMatematika = 0;
  nomorSoalMatematika = 1;
  jawabanBenarMatematika = 0;

  elemenSkorMatematika.textContent = skorMatematika;
  tampilkanSoalMatematika();
}


/* ====================================================================
   BAGIAN 6 — GAME SAINS
   ==================================================================== */

const TOTAL_SOAL_SAINS = 5;

const bankSoalSains = [
  {
    pertanyaan: "Apa yang dibutuhkan tumbuhan untuk membuat makanannya sendiri?",
    pilihan: ["Cahaya matahari", "Lampu kamar", "Cat tembok", "Asap kendaraan"],
    jawabanBenar: "Cahaya matahari",
  },
  {
    pertanyaan: "Planet apa yang paling dekat dengan Matahari?",
    pilihan: ["Merkurius", "Mars", "Bumi", "Yupiter"],
    jawabanBenar: "Merkurius",
  },
  {
    pertanyaan: "Air akan berubah menjadi uap jika dipanaskan sampai...",
    pilihan: ["Mendidih", "Membeku", "Mengeras", "Menguning"],
    jawabanBenar: "Mendidih",
  },
  {
    pertanyaan: "Hewan apa yang bernapas dengan insang?",
    pilihan: ["Ikan", "Kucing", "Burung", "Kelinci"],
    jawabanBenar: "Ikan",
  },
  {
    pertanyaan: "Bagian tubuh apa yang digunakan untuk memompa darah?",
    pilihan: ["Jantung", "Paru-paru", "Ginjal", "Lambung"],
    jawabanBenar: "Jantung",
  },
  {
    pertanyaan: "Proses tumbuhan mengeluarkan oksigen disebut?",
    pilihan: ["Fotosintesis", "Respirasi", "Fermentasi", "Evaporasi"],
    jawabanBenar: "Fotosintesis",
  },
  {
    pertanyaan: "Benda langit yang bercahaya di malam hari dan mengelilingi Bumi adalah?",
    pilihan: ["Bulan", "Komet", "Meteor", "Asteroid"],
    jawabanBenar: "Bulan",
  },
  {
    pertanyaan: "Apa nama gas yang kita hirup untuk bernapas?",
    pilihan: ["Oksigen", "Karbon dioksida", "Nitrogen", "Helium"],
    jawabanBenar: "Oksigen",
  },
  {
    pertanyaan: "Hewan yang mengalami metamorfosis dari ulat menjadi apa?",
    pilihan: ["Kupu-kupu", "Capung", "Lebah", "Semut"],
    jawabanBenar: "Kupu-kupu",
  },
  {
    pertanyaan: "Benda yang bisa ditarik oleh magnet biasanya terbuat dari?",
    pilihan: ["Besi", "Kayu", "Plastik", "Kertas"],
    jawabanBenar: "Besi",
  },
  {
    pertanyaan: "Apa yang terjadi pada es jika dibiarkan di suhu ruangan?",
    pilihan: ["Mencair", "Membeku", "Menguap jadi padat", "Tetap sama"],
    jawabanBenar: "Mencair",
  },
  {
    pertanyaan: "Lapisan Bumi paling luar tempat kita tinggal disebut?",
    pilihan: ["Kerak Bumi", "Inti Bumi", "Mantel Bumi", "Atmosfer"],
    jawabanBenar: "Kerak Bumi",
  },
];

let skorSains = 0;
let nomorSoalSains = 1;
let jawabanBenarSains = 0;
let soalTerpilihSains = [];

const elemenSkorSains = document.getElementById("skor-sains");
const elemenNomorSoalSains = document.getElementById("nomor-soal-sains");
const elemenTeksSoalSains = document.getElementById("teks-soal-sains");
const elemenPilihanSains = document.getElementById("pilihan-sains");
const elemenPesanSains = document.getElementById("pesan-sains");

function tampilkanSoalSains() {
  const soal = soalTerpilihSains[nomorSoalSains - 1];

  elemenTeksSoalSains.textContent = soal.pertanyaan;
  elemenNomorSoalSains.textContent = `${nomorSoalSains} / ${TOTAL_SOAL_SAINS}`;
  elemenPesanSains.textContent = "\u00A0";

  const pilihanTeracak = acakArray(soal.pilihan);

  elemenPilihanSains.innerHTML = "";
  pilihanTeracak.forEach((teksPilihan) => {
    const tombolPilihan = document.createElement("button");
    tombolPilihan.type = "button";
    tombolPilihan.className = "tombol-pilihan";
    tombolPilihan.textContent = teksPilihan;

    tombolPilihan.addEventListener("click", () => {
      prosesJawabanSains(tombolPilihan, teksPilihan, soal.jawabanBenar);
    });

    elemenPilihanSains.appendChild(tombolPilihan);
  });
}

function prosesJawabanSains(tombolDiklik, teksDipilih, jawabanBenar) {
  const semuaTombolPilihan = elemenPilihanSains.querySelectorAll(".tombol-pilihan");
  semuaTombolPilihan.forEach((t) => (t.disabled = true));

  if (teksDipilih === jawabanBenar) {
    tombolDiklik.classList.add("benar");
    elemenPesanSains.textContent = "Tepat sekali! 🌟";
    elemenPesanSains.style.color = "var(--hijau-tua)";
    skorSains += 20;
    jawabanBenarSains += 1;
  } else {
    tombolDiklik.classList.add("salah");
    elemenPesanSains.textContent = `Belum tepat. Jawaban: ${jawabanBenar}`;
    elemenPesanSains.style.color = "var(--merah-lembut)";

    semuaTombolPilihan.forEach((t) => {
      if (t.textContent === jawabanBenar) {
        t.classList.add("benar");
      }
    });
  }

  elemenSkorSains.textContent = skorSains;

  setTimeout(() => {
    if (nomorSoalSains >= TOTAL_SOAL_SAINS) {
      tampilkanHasil("sains", skorSains, jawabanBenarSains, TOTAL_SOAL_SAINS);
    } else {
      nomorSoalSains += 1;
      tampilkanSoalSains();
    }
  }, 1200);
}

function mulaiGameSains() {
  skorSains = 0;
  nomorSoalSains = 1;
  jawabanBenarSains = 0;

  soalTerpilihSains = acakArray(bankSoalSains).slice(0, TOTAL_SOAL_SAINS);

  elemenSkorSains.textContent = skorSains;
  tampilkanSoalSains();
}


/* ====================================================================
   BAGIAN 7 — HALAMAN HASIL & "MAIN LAGI"
   ==================================================================== */

const elemenJudulHasil = document.getElementById("judul-hasil");
const elemenTeksHasil = document.getElementById("teks-hasil");
const tombolMainLagi = document.getElementById("tombol-main-lagi");

function tampilkanHasil(jenisGame, skorAkhir, jumlahBenar, totalSoal) {
  state.gameTerakhir = jenisGame;

  const persentase = jumlahBenar / totalSoal;
  let pesanSemangat;

  if (persentase === 1) {
    pesanSemangat = `Sempurna, ${state.namaPemain}! Semua jawabanmu benar! 🏆`;
  } else if (persentase >= 0.7) {
    pesanSemangat = `Hebat, ${state.namaPemain}! Kamu jago sekali! 🌟`;
  } else if (persentase >= 0.4) {
    pesanSemangat = `Kerja bagus, ${state.namaPemain}! Terus berlatih ya! 💪`;
  } else {
    pesanSemangat = `Tetap semangat, ${state.namaPemain}! Coba lagi, kamu pasti bisa! 🌈`;
  }

  elemenJudulHasil.textContent = pesanSemangat;
  elemenTeksHasil.textContent =
    `Skor: ${skorAkhir}  •  Benar: ${jumlahBenar} dari ${totalSoal} soal`;

  tampilkanHalaman("halaman-hasil");
}

tombolMainLagi.addEventListener("click", () => {
  if (state.gameTerakhir === "matematika") {
    tampilkanHalaman("halaman-matematika");
    mulaiGameMatematika();
  } else if (state.gameTerakhir === "sains") {
    tampilkanHalaman("halaman-sains");
    mulaiGameSains();
  } else {
    tampilkanHalaman("halaman-menu");
  }
});


/* ====================================================================
   BAGIAN 8 — INISIALISASI
   ==================================================================== */

bangunPaletWarna();

tampilkanHalaman("halaman-nama");
inputNama.focus();