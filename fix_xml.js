const fs = require('fs');
const path = require('path');

function fixInDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            fixInDir(fullPath);
        } else if (fullPath.endsWith('.ejs')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            
            // Fix xml tag
            content = content.replace(/<\$xml version="1\.0" encoding="utf-8"\$>/g, '<?xml version="1.0" encoding="utf-8"?>');
            
            fs.writeFileSync(fullPath, content);
        }
    }
}

fixInDir(path.join(__dirname, 'templates'));
console.log('Done fixing XML tags.');
