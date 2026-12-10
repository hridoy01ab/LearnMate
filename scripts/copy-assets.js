const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'www');
if (!fs.existsSync(path.join(dir, 'index.html'))) throw new Error('www/index.html missing');
console.log('LearnMate web assets ready:', dir);
