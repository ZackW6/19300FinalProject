//IDK man, these are in the source for taking a fodler as input.
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('node:path');

//Express, aka NodeJS, which represents the app itself, as a server
const app = express();
app.use(cors());

//https://expressjs.com/en/resources/middleware/multer/

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    //Safety, if username is not present, give them something at least
    const rawUser = req.headers['x-username'] || 'anonymous';

    //Again safety, some keyboard keys can't be turned into folder names, so remove 
    const safeUser = path.basename(String(rawUser)).replace(/[^a-zA-Z0-9_-]/g, '_');
    const uploadPath = path.join('uploads', safeUser);

    //Make path if not found
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    //Get filename and store file in it
    const name = path.basename(file.originalname || 'file');
    cb(null, name || 'file');
  },
});

const upload = multer({ storage: storage });

app.post('/upload', upload.array('files'), (req, res) => {
  res.send('SUCCESS');
});

app.listen(3000, () => {
  console.log('3000 because 8080 is taken');
});
