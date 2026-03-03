const fs = require('fs');

const code = fs.readFileSync('d:/WebDev/html to next/body-content.html', 'utf8');

let tsx = code
    // Attributes
    .replace(/class=/g, 'className=')
    .replace(/colspan=/g, 'colSpan=')
    .replace(/for=/g, 'htmlFor=')
    // HTML Comments
    .replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}')
    // Inline Styles
    .replace(/style="([^"]*)"/g, (match, cssText) => {
        const rules = cssText.split(';').filter(r => r.trim() !== '');
        const obj = {};
        rules.forEach(rule => {
            let [key, ...values] = rule.split(':');
            if (key && values.length > 0) {
                let camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                // Handle specifics like vendor prefixes if necessary, basic camelCase is usually fine though.
                obj[camelKey] = values.join(':').trim();
            }
        });
        return `style={${JSON.stringify(obj)}}`;
    })
    // Self closing tags that might need closure in JSX
    .replace(/<img([^>]*)>/g, (match, attrs) => {
        if (attrs.endsWith('/')) return match;
        return `<img${attrs} />`;
    })
    .replace(/<br([^>]*)>/g, (match, attrs) => {
        if (attrs.endsWith('/')) return match;
        return `<br${attrs} />`;
    })
    .replace(/<hr([^>]*)>/g, (match, attrs) => {
        if (attrs.endsWith('/')) return match;
        return `<hr${attrs} />`;
    });

const output = `export default function Page() {
  return (
    <main>
${tsx}
    </main>
  );
}`;

fs.writeFileSync('d:/WebDev/html to next/voltron-castle/src/app/page.tsx', output);
console.log('Conversion complete!');
