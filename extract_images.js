const fs = require('fs');
const html = fs.readFileSync('d:/WebDev/html to next/index.html', 'utf8');
const regex = /src="(data:image\/(webp|png);base64,([^"]+))"/g;

let match;
let count = 0;
while ((match = regex.exec(html)) !== null) {
    count++;
    const ext = match[2];
    const b64 = match[3];
    const buffer = Buffer.from(b64, 'base64');
    console.log(`Writing img-${count}.${ext}`);
    fs.writeFileSync(`d:/WebDev/html to next/voltron-castle/public/img-${count}.${ext}`, buffer);
}
console.log('Finished extracting images.');
