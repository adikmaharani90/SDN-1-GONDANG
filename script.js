// 1. Membidik Elemen Tombol Sakelar dan Body (DOM Selection)
const tombolMode = document.getElementById("tombol-mode");
const elemenBody = document.body;

// 2. Memberikan Event Listener untuk Fitur Dark Mode
if (tombolMode) {
    tombolMode.addEventListener("click", function() {
        // Toggle class 'dark-theme' pada elemen body
        elemenBody.classList.toggle("dark-theme");
        
        // Logika Penggantian Teks pada Tombol
        if (elemenBody.classList.contains("dark-theme")) {
            tombolMode.textContent = "Mode Terang";
            tombolMode.classList.replace("btn-outline-light", "btn-info");
        } else {
            tombolMode.textContent = "Mode Gelap";
            tombolMode.classList.replace("btn-info", "btn-outline-light");
        }
    });
}

// 3. Interaktivitas Pengiriman Form Kontak
const formKontak = document.getElementById("form-kontak");
if (formKontak) {
    formKontak.addEventListener("submit", function(event) {
        event.preventDefault(); // Mencegah form melakukan reload halaman default
        const nama = document.getElementById("nama").value;
        alert(`Terima kasih ${nama}, pesan Anda telah berhasil terkirim ke SDN Negeri 1 Gondang!`);
        formKontak.reset();
    });
}