// מגיש: ליאון מברין
// כיתה: 51/1

const express = require('express');
const path = require('path')
const fs = require('fs')

const app = express();
const PORT = 3000;

const hello1 = (_req, _res, next) => {
  console.log("Hello1");
  next();
}

const hello2 = (_req, _res, next) => {
  console.log("Hello2");
  next();
}

app.use('/users', hello1, hello2, (_req, res) => {
  res.send(fs.readFileSync(path.join(__dirname,'users_page.html'), 'utf-8'));
});

app.use(hello1, hello2,(_req, res) => {
  res.send(fs.readFileSync(path.join(__dirname,'other_page.html'),'utf-8'));
});

app.listen(PORT, () => {
  console.log(`The server runs on port ${PORT}`);
});