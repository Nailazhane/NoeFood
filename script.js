/* ==========================================================================
   1. FITUR DETEKSI LAYAR (RESPONSIF)
   Fungsi: Menambahkan class "mobile" pada bodi web jika dibuka di bawah 768px.
   ========================================================================== */
function cekLayar() {
    if (window.innerWidth < 768) {
        document.body.classList.add("mobile");
    } else {
        document.body.classList.remove("mobile");
    }
}
// Jalankan fungsi saat halaman pertama dimuat (load) dan saat layar diubah ukurannya (resize)
window.addEventListener("load", cekLayar);
window.addEventListener("resize", cekLayar);


/* ==========================================================================
   2. FITUR SLIDER TESTIMONI
   Fungsi: Menggeser kontainer testimoni ke kanan dan ke kiri sebesar 250 pixel.
   ========================================================================== */
let scrollAmount = 0; // Menyimpan posisi koordinat geser slider

function slideRight() {
    const container = document.getElementById("testi");
    scrollAmount -= 250; // Geser ke kanan (koordinat minus)
    container.style.transform = "translateX(" + scrollAmount + "px)";
}

function slideLeft() {
    const container = document.getElementById("testi");
    scrollAmount += 250; // Geser kembali ke kiri (koordinat plus)

    if (scrollAmount > 0) {
        scrollAmount = 0; // Batasi agar tidak bisa digeser kebablasan ke kiri
    }
    container.style.transform = "translateX(" + scrollAmount + "px)";
}


function bukaResep(provinsi) {
    const modal = document.getElementById("modalResep");
    const judul = document.getElementById("judulResep");
    const isi = document.getElementById("isiResep");

    judul.innerText = "Daftar Resep " + provinsi;
    isi.innerHTML = daftarResep[provinsi] || "<p>Resep belum tersedia.</p>"; // Proteksi jika data kosong
    modal.style.display = "block"; // Memunculkan modal
}

function tutupResep() {
    document.getElementById("modalResep").style.display = "none"; // Menyembunyikan modal
}

// Menutup modal secara otomatis jika pengguna mengeklik area luar kotak putih modal
window.onclick = function(event) {
    const modal = document.getElementById("modalResep");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


/* ==========================================================================
   4. ANIMASI ANGKA BERJALAN (COUNTER EFFECT)
   Fungsi: Menggerakkan angka statistik dari 0 hingga target saat ter-scroll.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');

    const mulaiAnimasi = (counter) => {
        // Ambil angka target dari atribut 'data-target' di HTML
        let target = parseInt(counter.getAttribute('data-target'), 10);
        
        // Cadangan (Fallback): Jika data-target lupa diisi di HTML, sistem otomatis menebak nilainya
        if (isNaN(target)) {
            const textHTML = counter.nextElementSibling?.innerText || '';
            if (textHTML.includes('RESEP')) target = 32;
            else if (textHTML.includes('PULAU')) target = 4;
            else if (textHTML.includes('BAHAN')) target = 100;
            else target = 10; 
        }

        let count = 0;
        const duration = 1500; // Total durasi animasi (1.8 detik)
        const stepTime = Math.max(Math.floor(duration / target), 20); // Menghitung interval kecepatan

        // Menjalankan perulangan penambahan angka menggunakan setInterval
        counter.timerId = setInterval(() => {
            count++;

            // Jika target 100, tambahkan simbol persen (%), jika tidak tampilkan angkinya saja
            counter.innerText = (target === 100) ? count + '%' : count;

            // Hentikan animasi jika hitungan sudah mencapai target angka
            if (count >= target) {
                clearInterval(counter.timerId);
            }
        }, stepTime);
    };

    const hentikanDanReset = (counter) => {
        if (counter.timerId) clearInterval(counter.timerId);
        counter.innerText = '0'; // Kembalikan ke angka 0 saat tidak terlihat di layar
    };

    // IntersectionObserver: Fitur canggih untuk mendeteksi elemen masuk ke layar saat di-scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                mulaiAnimasi(entry.target); // Jalankan animasi jika elemen terlihat 20% di layar
            } else {
                hentikanDanReset(entry.target); // Reset ke 0 jika elemen keluar dari layar
            }
        });
    }, { threshold: 0.2 });

    // Perintahkan observer untuk mengawasi seluruh class .counter
    counters.forEach(counter => observer.observe(counter));
});