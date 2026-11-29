const express = require('express');
const multer = require('multer');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('node:path');

const app = express();
app.use(cors());

//https://expressjs.com/en/resources/middleware/multer/

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const rawUser = req.headers['x-username'] || 'anonymous';

    const safeUser = path.basename(String(rawUser)).replace(/[^a-zA-Z0-9_-]/g, '_');
    const uploadPath = path.join('uploads', safeUser);

    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err);
      cb(null, file.fieldname + '-' + raw.toString('hex') + path.extname(file.originalname));
    });
  },
});

const upload = multer({ storage: storage });

app.post('/upload', upload.array('files'), (req, res) => {
  res.send('SUCCESS');
});

app.listen(3000, () => {
  console.log('3000 because 8080 is taken');
});
