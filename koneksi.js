const mysql = require("mysql2");

const koneksi = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "perpustakaan"
});

koneksi.connect((err) => {
    if (err) {
        console.log("Koneksi gagal");
    } else {
        console.log("Database terkoneksi");
    }
});

module.exports = koneksi;