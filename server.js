
const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const storage = multer.diskStorage({
destination: (req, file, cb) => { cb(null, 'uploads/'); },
filename: (req, file, cb) => { cb(null, Date.now() + '-' + file.originalname); }
});
const upload = multer({ storage: storage });
app.use(express.static(path.join(__dirname, 'public')));
app.post('/upload', upload.single('file'), (req, res) => {
if (!req.file) { return res.status(400).send('Keine Datei hochgeladen.'); }
res.send('Datei erfolgreich hochgeladen!');
});
const PORT = 3000;
app.listen(PORT, () => { console.log(`Server läuft auf http://localhost:${PORT}`); });
