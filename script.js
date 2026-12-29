document.getElementById("seminarForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Mencegah reload halaman

    // Menampilkan pesan sukses
    document.getElementById("successMessage").classList.remove("hidden");

    // Mengosongkan form setelah submit
    this.reset();
});
