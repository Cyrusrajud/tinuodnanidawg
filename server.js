const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const DATA_FILE = './database.json';

// Ensure the file exists so it doesn't crash on the first run
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]');
}

app.get('/attendance', (req, res) => {
    const data = fs.readFileSync(DATA_FILE);
    res.json(JSON.parse(data));
});

app.post('/attendance', (req, res) => {
    console.log("Data received:", req.body); // Check your VS Code Terminal for this!
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    data.push(req.body);
    
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.status(201).send("Saved!");
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));