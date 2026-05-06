// SPLASH
setTimeout(() => {
  document.getElementById("splash").style.display = "none";
  document.getElementById("app").classList.remove("hidden");
}, 2000);

// DATA
let daftarObat = [];

// TAMBAH OBAT
function tambahObat() {
  let nama = prompt("Nama obat:");
  let jam = prompt("Jam minum:");

  if (nama && jam) {
    daftarObat.push({ nama, jam, selesai: false });
    render();
  }
}

// RENDER
function render() {
  let list = document.getElementById("list-obat");
  list.innerHTML = "";

  daftarObat.forEach((obat, i) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span>${obat.nama} (${obat.jam})</span>
      <div>
        <button onclick="selesai(${i})"><i class="fa-solid fa-check"></i></button>
        <button onclick="hapus(${i})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    if (obat.selesai) {
      li.style.textDecoration = "line-through";
      li.style.color = "gray";
    }

    list.appendChild(li);
  });
}

// SELESAI
function selesai(i) {
  daftarObat[i].selesai = !daftarObat[i].selesai;
  render();
}

// HAPUS
function hapus(i) {
  daftarObat.splice(i, 1);
  render();
}

// NAVBAR (dummy)
function menu(nama) {
  alert("Menu: " + nama);
}