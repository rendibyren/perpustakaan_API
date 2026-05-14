const express = require("express");
const cors = require("cors");
const koneksi = require("./koneksi");

const app = express();

app.use(cors());
app.use(express.json());


// GET ALL
app.get("/kategori", (req, res) => {
    const sql = "SELECT * FROM kategori";
    koneksi.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GET BY ID
app.get("/kategori/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM kategori WHERE id_kategori = ?";
    koneksi.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length === 0) return res.status(404).json({ message: "Kategori tidak ditemukan" });
        res.json(result[0]);
    });
});

// INSERT
app.post("/kategori", (req, res) => {
    const { nama_kategori } = req.body;
    const sql = "INSERT INTO kategori (nama_kategori) VALUES (?)";
    koneksi.query(sql, [nama_kategori], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Kategori berhasil ditambah" });
    });
});

// UPDATE
app.put("/kategori/:id", (req, res) => {
    const { id } = req.params;
    const { nama_kategori } = req.body;
    const sql = "UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?";
    koneksi.query(sql, [nama_kategori, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Kategori berhasil diupdate" });
    });
});

// DELETE
app.delete("/kategori/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM kategori WHERE id_kategori = ?";
    koneksi.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ message: "Gagal hapus, kategori mungkin sedang digunakan buku lain." });
        res.json({ message: "Kategori berhasil dihapus" });
    });
});



// GET ALL (JOIN Kategori)
app.get("/buku", (req, res) => {
    const sql = "SELECT buku.*, kategori.nama_kategori FROM buku JOIN kategori ON buku.id_kategori = kategori.id_kategori";
    koneksi.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GET BY ID
app.get("/buku/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM buku WHERE id_buku = ?";
    koneksi.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length === 0) return res.status(404).json({ message: "Buku tidak ditemukan" });
        res.json(result[0]);
    });
});

// INSERT
app.post("/buku", (req, res) => {
    const { judul, penulis, penerbit, tahun_terbit, stok, id_kategori } = req.body;
    const sql = "INSERT INTO buku (judul, penulis, penerbit, tahun_terbit, stok, id_kategori) VALUES (?, ?, ?, ?, ?, ?)";
    koneksi.query(sql, [judul, penulis, penerbit, tahun_terbit, stok, id_kategori], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Buku berhasil ditambah" });
    });
});

// UPDATE
app.put("/buku/:id", (req, res) => {
    const { id } = req.params;
    const { judul, penulis, penerbit, tahun_terbit, stok, id_kategori } = req.body;
    const sql = "UPDATE buku SET judul=?, penulis=?, penerbit=?, tahun_terbit=?, stok=?, id_kategori=? WHERE id_buku=?";
    koneksi.query(sql, [judul, penulis, penerbit, tahun_terbit, stok, id_kategori, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Buku berhasil diupdate" });
    });
});

// DELETE
app.delete("/buku/:id", (req, res) => {
    const { id } = req.params;
    koneksi.query("DELETE FROM buku WHERE id_buku = ?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Buku berhasil dihapus" });
    });
});



// GET ALL
app.get("/anggota", (req, res) => {
    koneksi.query("SELECT * FROM anggota", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GET BY ID
app.get("/anggota/:id", (req, res) => {
    const { id } = req.params;
    koneksi.query("SELECT * FROM anggota WHERE id_anggota = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length === 0) return res.status(404).json({ message: "Anggota tidak ditemukan" });
        res.json(result[0]);
    });
});

// INSERT (Menggunakan no_hp)
app.post("/anggota", (req, res) => {
    const { nama, alamat, no_hp } = req.body;
    koneksi.query("INSERT INTO anggota (nama, alamat, no_hp) VALUES (?, ?, ?)", [nama, alamat, no_hp], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Anggota berhasil ditambah" });
    });
});

// UPDATE
app.put("/anggota/:id", (req, res) => {
    const { id } = req.params;
    const { nama, alamat, no_hp } = req.body;
    koneksi.query("UPDATE anggota SET nama=?, alamat=?, no_hp=? WHERE id_anggota=?", [nama, alamat, no_hp, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Data anggota berhasil diupdate" });
    });
});

// DELETE
app.delete("/anggota/:id", (req, res) => {
    const { id } = req.params;
    koneksi.query("DELETE FROM anggota WHERE id_anggota = ?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Anggota berhasil dihapus" });
    });
});



// GET ALL (JOIN Buku & Anggota)
app.get("/peminjaman", (req, res) => {
    const sql = `
        SELECT peminjaman.*, buku.judul, anggota.nama 
        FROM peminjaman 
        JOIN buku ON peminjaman.id_buku = buku.id_buku 
        JOIN anggota ON peminjaman.id_anggota = anggota.id_anggota
    `;
    koneksi.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GET BY ID (Cek id_peminjaman)
app.get("/peminjaman/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM peminjaman WHERE id_peminjaman = ?";
    koneksi.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length === 0) return res.status(404).json({ message: "Transaksi tidak ditemukan" });
        res.json(result[0]);
    });
});

// INSERT (Menggunakan tanggal_pinjam & tanggal_kembali)
app.post("/peminjaman", (req, res) => {
    const { id_buku, id_anggota, tanggal_pinjam, tanggal_kembali, status } = req.body;
    const sql = "INSERT INTO peminjaman (id_buku, id_anggota, tanggal_pinjam, tanggal_kembali, status) VALUES (?, ?, ?, ?, ?)";
    koneksi.query(sql, [id_buku, id_anggota, tanggal_pinjam, tanggal_kembali, status || 'Dipinjam'], (err) => {
        if (err) return res.status(500).json({ message: "Gagal catat pinjam", error: err.sqlMessage });
        res.json({ message: "Peminjaman berhasil dicatat!" });
    });
});

// UPDATE
app.put("/peminjaman/:id", (req, res) => {
    const { id } = req.params;
    const { id_buku, id_anggota, tanggal_pinjam, tanggal_kembali, status } = req.body;
    const sql = "UPDATE peminjaman SET id_buku=?, id_anggota=?, tanggal_pinjam=?, tanggal_kembali=?, status=? WHERE id_peminjaman=?";
    koneksi.query(sql, [id_buku, id_anggota, tanggal_pinjam, tanggal_kembali, status, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Transaksi berhasil diupdate" });
    });
});

// DELETE
app.delete("/peminjaman/:id", (req, res) => {
    const { id } = req.params;
    koneksi.query("DELETE FROM peminjaman WHERE id_peminjaman = ?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Riwayat transaksi dihapus" });
    });
});


app.get("/statistik", (req, res) => {
    const sql = `
        SELECT 
            (SELECT COUNT(*) FROM buku) AS total_buku,
            (SELECT COUNT(*) FROM anggota) AS total_anggota,
            (SELECT COUNT(*) FROM peminjaman) AS total_pinjam,
            (SELECT COUNT(*) FROM peminjaman WHERE status = 'Dipinjam') AS sedang_dipinjam
    `;
    koneksi.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
});

app.listen(3000, () => {
    console.log("Server Berjalan di Port 3000");
});