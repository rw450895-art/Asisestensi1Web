document.getElementById("formJual").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let harga = parseInt(document.getElementById("harga").value);
    let jumlah = parseInt(document.getElementById("jumlah").value);
    let pelanggan = document.querySelector('input[name="pelanggan"]:checked').value;

    let total = harga * jumlah;
    let diskon = 0;

    // ✅ LOGIKA SESUAI SOAL NO 1
    if (pelanggan === "Member") {
        diskon = total * 0.20;
    } else {
        diskon = total * 0.10;
    }

    let bayar = total - diskon;

    document.getElementById("hasil").innerHTML = `
        <p>Nama Barang: ${nama}</p>
        <p>Total: Rp ${total}</p>
        <p>Diskon: Rp ${diskon}</p>
        <p><strong>Total Bayar: Rp ${bayar}</strong></p>
    `;
});