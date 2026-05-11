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
            
            // Revert all <? to <%
            content = content.replace(/<\?/g, '<%').replace(/\?>/g, '%>');
            
            // Regex to find all `<% ... %>` that do NOT start with `<%@` or `<%#`
            // and convert them to `<$ ... $>`
            content = content.replace(/<%([^@#].*?)%>/g, '<$$$1$>');
            
            fs.writeFileSync(fullPath, content);
        }
    }
}

fixInDir(path.join(__dirname, 'templates'));
console.log('Done fixing tags.');
