// Database keterangan untuk masing-masing benda (berdasarkan data-id)
const dataBenda = {
    1: {
        title: "Lego Technic / Speed Champions",
        description: " Mainan blok rakitan mobil balap Ferrari super keren yang melatih ketelitian, kreativitas, serta sangat cocok untuk anak yang menyukai dunia otomotif. "
    },
    2: {
        title: "Lego City",
        description: " Set lego bertema liburan pantai yang ceria, lengkap dengan minifigur karakter dan aksesori pendukung untuk merangsang imajinasi petualangan anak. "
    3: {
        title: "Lego Creator",
        descriptiom: " Mainan rakitan pesawat luar angkasa yang edukatif, mengajak si kecil menjelajahi galaksi dan melatih kemampuan motorik halus.   "
    },
    4: {
        title: "Kitchen Set Hijau Modern",
        description: "Mainan dapur-dapuran interaktif lengkap dengan perlengkapan masak dan aneka sayuran tiruan untuk buah hati yang suka bermain peran menjadi koki cilik."
    },
    5: {
        title: "Kitchen Set Portable (Koper Lipat)",
        description: "Set alat masak praktis yang bisa dilipat menjadi koper, sangat mudah dibawa bepergian dan tidak memakan tempat saat disimpan."
    },
    6: {
        title: "Kitchen Set Pink / Home Kitchen Deluxe",
        description: "Dapur mainan mewah dengan nuansa warna pastel yang menggemaskan, dilengkapi fitur lampu dan suara tiruan kompor sungguhan.   "
    },
    7: {
        title: "Play-Doh Set Aneka Warna & Alat Cetak",
        description: " Lilin mainan edukatif dengan berbagai pilihan warna cerah serta cetakan seru untuk melatih kreativitas seni anak.   "
    },
    8: {
        title: "Play-Doh 3-Pack Colorful",
        description:" Paket isi tiga wadah lilin Play-Doh lembut dan aman, sangat pas untuk menambah koleksi warna warni kreasi si kecil.   "
    },
    9: {
        title: "Play-Doh Set Fantasi / Unicorn   ",
        description: " Paket isi tiga wadah lilin Play-Doh lembut dan aman, sangat pas untuk menambah koleksi warna warni kreasi si kecil.   "
    }
};

// Mengambil elemen-elemen HTML yang dibutuhkan
const photoBoxes = document.querySelectorAll('.photo-box');
const modal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

// Fungsi ketika foto diklik
photoBoxes.forEach(box => {
    box.addEventListener('click', () => {
        const id = box.getAttribute('data-id');
        const imgSrc = box.querySelector('img').src;
        
        // Masukkan data ke dalam modal
        modalImg.src = imgSrc;
        modalTitle.textContent = dataBenda[id].title;
        modalDescription.textContent = dataBenda[id].description;
        
        // Tampilkan modal
        modal.style.display = 'flex';
    });
});

// Fungsi untuk menutup modal saat tombol (X) diklik
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Menutup modal jika pengguna mengklik area di luar kotak modal
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

script