const produk = [
    { nama: "Template jilid buku dino", harga: "Rp.35.000", gambar: "image/jilid buku dino.webp", link: "image/jilid buku dino.webp", Link: "https://lynk.id/muhammadmiftahudinfahri/gd0q6w34mpd5" },
    { nama: "logo UMKM", harga: "Rp.10.000", gambar: "image/logo es teh.webp", link: "https://lynk.id/muhammadmiftahudinfahri/lmx6yl71vm1d" },
    { nama: "Membuat nama hewan", harga: "Rp.30.000", gambar: "image/membauat nama hewan.webp", link: "https://lynk.id/muhammadmiftahudinfahri/5ev0kql1my8p" },
    { nama: "Mewarnai", harga: "Rp.20.000", gambar: "image/mewarnai anak.webp", link: "https://lynk.id/muhammadmiftahudinfahri/r4dk4yv93xlz" },
    { nama: "Mewarnai buah", harga: "Rp.15.000", gambar: "image/mewarnai buah.webp", link: "https://lynk.id/muhammadmiftahudinfahri/48qkegpq70p0" },
    { nama: "Mewarnai hewan", harga: "Rp.10.000", gambar: "image/mewarnai hewan.webp", link: "https://lynk.id/muhammadmiftahudinfahri/63yxoppxmz50" },
    { nama: "Poster HSN", harga: "Rp.5.000", gambar: "image/poster HSN.webp", link: "https://lynk.id/muhammadmiftahudinfahri/80x3olym04o0" },
    { nama: "Poster sumpah pemuda", harga: "Rp.3.000", gambar: "image/poster sumpah pemuda.webp", link: "https://lynk.id/muhammadmiftahudinfahri/ogyy6gq6rjek" },
    { nama: "Selamat & sukses", harga: "Rp.3.000", gambar: "image/selamat dan sukses.webp", link: "https://lynk.id/muhammadmiftahudinfahri/37pv5l4meywg" },
    { nama: "Belajar & bermain", harga: "Rp.15.000", gambar: "image/berlajarBermain.webp", link: "https://lynk.id/muhammadmiftahudinfahri/vw511022ywxn" },
];

const daftar = document.getElementById("daftarProduk");

produk.forEach(function (item) {
    const kotak = document.createElement("div");
    kotak.className = "produk";

    const gambar = document.createElement("img");
    gambar.src = item.gambar;
    gambar.alt = item.nama;

    const nama = document.createElement("h3");
    nama.textContent = item.nama;

    const harga = document.createElement("p");
    harga.textContent = item.harga;

    const tombol = document.createElement("a");
    tombol.className = "tombol-beli";
    tombol.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Beli Sekarang';

    if (item.link) {
        tombol.href = item.link;
        tombol.target = "_blank";
        tombol.rel = "noopener";
    } else {
        tombol.href = "#";
        tombol.addEventListener("click", function (event) {
            event.preventDefault();
            alert("Link pembelian belum diisi.");
        });
    }

    kotak.append(gambar, nama, harga, tombol);
    daftar.appendChild(kotak);
});