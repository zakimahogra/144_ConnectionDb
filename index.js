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

// =====================
// GET semua mahasiswa
// =====================
app.get('/mahasiswa', (req, res) => {
    const query = 'SELECT * FROM biodata';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            res.status(500).send('Error fetching data');
            return;
        }
        res.json(results);
    });
});

// POST /mahasiswa - create new mahasiswa
app.post('/mahasiswa', (req, res) => {
    const { nama, alamat, agama } = req.body;
    // basic validation
    if (!nama || !alamat || !agama) {
        return res.status(400).json({ error: 'nama, alamat, and agama are required' });
    }

    const sql = 'INSERT INTO biodata (nama, alamat, agama) VALUES (?, ?, ?)';
    db.query(sql, [nama, alamat, agama], (err, result) => {
        if (err) {
            console.error('DB error on INSERT:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        // return the created resource id and data
        res.status(201).json({ id: result.insertId, nama, alamat, agama });
    });
});


// Jalankan server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
