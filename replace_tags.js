const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceInDir(fullPath);
        } else if (fullPath.endsWith('.ejs')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            content = content.replace(/<%/g, '<?').replace(/%>/g, '?>');
            fs.writeFileSync(fullPath, content);
        }
    }
}

replaceInDir(path.join(__dirname, 'templates'));
console.log('Done replacing tags.');
