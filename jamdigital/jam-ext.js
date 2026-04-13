function updateJam() {
    const now = new Date();

    // Jam
    let jam = String(now.getHours()).padStart(2, '0');
    let menit = String(now.getMinutes()).padStart(2, '0');
    let detik = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("jam").innerText = `${jam}:${menit}:${detik}`;

    // Hari biasa
    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const hariIni = hari[now.getDay()];

    // Hari Jawa
    const jawa = ["Legi","Pahing","Pon","Wage","Kliwon"];
    const jawaIni = jawa[now.getDate() % 5];

    // Tanggal
    const tanggal = now.getDate();
    const bulan = now.toLocaleString('id-ID', { month: 'long' });
    const tahun = now.getFullYear();

    document.getElementById("tanggal").innerText =
        `${hariIni} ${jawaIni}, ${tanggal} ${bulan} ${tahun}`;
}

setInterval(updateJam, 1000);
updateJam();