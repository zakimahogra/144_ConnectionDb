const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const PORT = process.env.PORT || 3001;
const app = express();

// Middleware agar bisa membaca body JSON dari POST request
app.use(bodyParser.json());

// Koneksi ke database MySQL
const db = mysql.createConnection({ 
    host: 'localhost',
    user: 'root',
    port: '3309',
    password: 'kikaho86',
    database: 'mahasiswa'
});

db.connect((err) => {
    if (err) {
        console.log('Error connecting to MySQL: ' + err.stack);
        return;
    }
    console.log('Connected to MySQL successfully');
});

// Route utama
app.get('/', (req, res) => {
    res.send('Hello World');
});



// Jalankan server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
