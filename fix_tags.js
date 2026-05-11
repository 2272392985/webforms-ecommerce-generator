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
            
            // Revert all <? to <% first to get a clean slate
            content = content.replace(/<\?/g, '<%').replace(/\?>/g, '%>');
            
            // Now, ONLY replace <% that are part of EJS logic.
            // EJS logic: <% if, <% }, <% else, <%=
            content = content.replace(/<% if/g, '<$ if');
            content = content.replace(/<% }/g, '<$ }');
            content = content.replace(/<% else/g, '<$ else');
            content = content.replace(/<%=/g, '<$=');
            
            // For the closing tags of EJS logic, it's a bit harder since they are all %>
            // We can replace %> with $> globally, EXCEPT for ASP.NET tags like <%@ ... %> or <%# ... %> or <%= ... %> inside ASPX.
            // Wait, I can just replace `%>` with `$>` globally, and then restore ASP.NET tags if needed.
            // But ASP.NET tags use %> at the end.
            
            fs.writeFileSync(fullPath, content);
        }
    }
}

fixInDir(path.join(__dirname, 'templates'));
console.log('Done fixing tags step 1.');
