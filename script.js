function beliProduk(nama, harga) {
    document.getElementById('form-pembelian').style.display = 'block';
    document.getElementById('produkPesanan').value = nama;
    document.getElementById('hargaProduk').value = "Rp " + harga.toLocaleString('id-ID');
    document.getElementById('pesanSukses').style.display = 'none';
}

document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil data form
    const namaPembeli = document.getElementById('namaPembeli').value.trim();
    const alamatPembeli = document.getElementById('alamatPembeli').value.trim();
    const produkPesanan = document.getElementById('produkPesanan').value;
    const hargaProduk = document.getElementById('hargaProduk').value;

    if (!namaPembeli || !alamatPembeli) {
        alert("Mohon lengkapi data nama dan alamat pengiriman!");
        return;
    }

    // Simulasi kirim data ke server (bisa disambungkan ke backend)
    // Contoh: alert, clear form, tampilkan pesan sukses

    alert(`Terima kasih, ${namaPembeli}! Pesanan Anda untuk ${produkPesanan} dengan harga ${hargaProduk} akan kami proses dan kirim ke alamat:\n${alamatPembeli}`);

    this.reset();
    document.getElementById('pesanSukses').style.display = 'block';
});

function batal() {
    document.getElementById('form-pembelian').style.display = 'none';
    document.getElementById('pesanSukses').style.display = 'none';
}
