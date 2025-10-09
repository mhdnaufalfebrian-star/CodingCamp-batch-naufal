// ===================================================
// Bagian 1: Fungsi Sambutan Dinamis (Langkah 4 Alur Kerja)
// ===================================================
function setWelcomeMessage() {
    // Anda bisa mengganti "Harfi" dengan nama Anda sendiri jika mau
    const userName = "Harfi"; 
    const welcomeElement = document.getElementById('welcome-message');
    
    // Pastikan elemen 'welcome-message' ada di index.html sebelum mengisi teks
    if (welcomeElement) {
        welcomeElement.textContent = `Hi ${userName}, Welcome To Website`; 
    }
}

// ===================================================
// Bagian 2: Validasi dan Tampil Formulir (Langkah 5 Alur Kerja)
// ===================================================
function validateForm(event) {
    event.preventDefault(); // Mencegah reload halaman saat submit
    
    // 1. Ambil Nilai dari Input
    const nama = document.getElementById('nama').value;
    const tanggalLahir = document.getElementById('tanggal').value;
    // Mendapatkan radio button yang tercentang
    const jenisKelaminElement = document.querySelector('input[name="JenisKelamin"]:checked');
    const pesan = document.getElementById('pesan').value;
    
    const outputDiv = document.getElementById('form-output');
    outputDiv.innerHTML = ''; // Mengosongkan output sebelumnya

    // 2. Lakukan Validasi Wajib
    if (!nama || !tanggalLahir || !jenisKelaminElement || !pesan) {
        // Tampilkan pesan kesalahan di outputDiv, bukan pop-up alert
        outputDiv.innerHTML = '<p style="color: red;"><strong>ERROR:</strong> Semua kolom wajib diisi!</p>';
        return; 
    }

    // 3. Tampilkan Nilai (Jika Valid)
    const currentDate = new Date().toUTCString();
    
    outputDiv.innerHTML = `
        <div class="form-result">
            <h4>Output Formulir - ${currentDate}</h4>
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Tanggal Lahir:</strong> ${tanggalLahir}</p>
            <p><strong>Jenis Kelamin:</strong> ${jenisKelaminElement.value}</p>
            <p><strong>Pesan:</strong> ${pesan}</p>
        </div>
    `;
    
    // Opsional: Kosongkan formulir setelah sukses submit
    document.getElementById('contact-form').reset();
}

// ===================================================
// Bagian 3: Inisialisasi Aplikasi
// ===================================================
document.addEventListener('DOMContentLoaded', () => {
    // Jalankan fungsi sambutan saat halaman dimuat
    setWelcomeMessage(); 
    
    // Pasang Event Listener ke Formulir
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', validateForm);
    }
});