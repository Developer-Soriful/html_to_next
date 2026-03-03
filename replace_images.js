const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');
const regex = /<img\s+src="data:image\/(webp|png);base64,[^"]+"/g;

let count = 0;
content = content.replace(regex, (match, ext) => {
    count++;
    console.log('Replacing img-' + count + '.' + ext);
    return `<img src="/img-${count}.${ext}"`;
});

fs.writeFileSync('src/app/page.tsx', content);
console.log('Done replacing ' + count + ' images.');
