function updateClock() {
    const now = new Date();

    // JAM
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    document.getElementById("clock").textContent = `${h}:${m}:${s}`;

    // TANGGAL
    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

    let hariIni = hari[now.getDay()];
    let tgl = now.getDate();
    let bln = bulan[now.getMonth()];
    let thn = now.getFullYear();

    document.getElementById("date").textContent =
        `${hariIni}, ${tgl} ${bln} ${thn}`;

    // WETON JAWA
    const pasaran = ["Legi","Pahing","Pon","Wage","Kliwon"];

    // Patokan: 1 Januari 2024 = Senin Legi
    const baseDate = new Date(2024, 0, 1);
    const selisihHari = Math.floor(
        (now - baseDate) / (1000 * 60 * 60 * 24)
    );

    let wetonHari = hari[now.getDay()];
    let wetonPasaran = pasaran[selisihHari % 5];

    document.getElementById("weton").textContent =
        `${wetonHari} ${wetonPasaran}`;
}

// Jalan tiap 1 detik
setInterval(updateClock, 1000);

// Jalankan pertama kali
updateClock();