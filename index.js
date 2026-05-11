const fs = require('fs-extra');
const http = require('http');
const path = require('path');
const generate = require('./generator');

const PORT = 3000;
const CONFIG_PATH = path.join(__dirname, 'config.json');

// CLI 模式（--cli 或 --no-server）
if (process.argv.includes('--cli') || process.argv.includes('--no-server')) {
    runCli();
} else {
    startServer();
}

async function runCli() {
    console.log('=== ASP.NET WebForms E-commerce Generator (CLI) ===');
    if (!fs.existsSync(CONFIG_PATH)) {
        console.error('config.json not found!');
        process.exit(1);
    }
    const config = await fs.readJson(CONFIG_PATH);
    console.log(`Generating project: ${config.projectName}`);
    console.log(`Architecture: ${config.architecture} | Database: ${config.database} | User: ${config.userSystem}`);
    try {
        await generate(config);
        console.log(`\nDone! Output: output/${config.projectName}/`);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

function startServer() {
    const server = http.createServer(async (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
            res.writeHead(204); res.end(); return;
        }

        const url = new URL(req.url, 'http://localhost');

        // GET / — 配置界面
        if (req.method === 'GET' && url.pathname === '/') {
            const html = fs.readFileSync(path.join(__dirname, 'configurator.html'), 'utf-8');
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(html);
            return;
        }

        // GET /api/config — 读取配置
        if (req.method === 'GET' && url.pathname === '/api/config') {
            try {
                const config = fs.existsSync(CONFIG_PATH) ? await fs.readJson(CONFIG_PATH) : getDefaultConfig();
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(config, null, 2));
            } catch (e) {
                res.writeHead(500);
                res.end(JSON.stringify({ error: e.message }));
            }
            return;
        }

        // POST /api/config — 保存配置
        if (req.method === 'POST' && url.pathname === '/api/config') {
            const body = await readBody(req);
            try {
                const config = JSON.parse(body);
                await fs.writeJson(CONFIG_PATH, config, { spaces: 4 });
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
            } catch (e) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: e.message }));
            }
            return;
        }

        // POST /api/generate — 触发生成
        if (req.method === 'POST' && url.pathname === '/api/generate') {
            try {
                const config = fs.existsSync(CONFIG_PATH) ? await fs.readJson(CONFIG_PATH) : getDefaultConfig();
                console.log(`Generating project: ${config.projectName}...`);
                await generate(config);
                console.log('Generation complete!');
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, projectName: config.projectName }));
            } catch (e) {
                console.error('Generation error:', e);
                res.writeHead(500);
                res.end(JSON.stringify({ error: e.message }));
            }
            return;
        }

        // 404
        res.writeHead(404);
        res.end('Not found');
    });

    server.listen(PORT, () => {
        console.log('=== ASP.NET WebForms E-commerce Generator ===');
        console.log(`配置界面: http://localhost:${PORT}`);
        console.log('浏览器中打开上述地址，可视化配置后点击「生成项目」');
        console.log('(使用 node index.js --cli 可直接从 config.json 生成)\n');
    });
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let data = '';
        req.on('data', chunk => data += chunk);
        req.on('end', () => resolve(data));
        req.on('error', reject);
    });
}

function getDefaultConfig() {
    return {
        projectName: 'MyEcommerceStore',
        architecture: 'two-layer',
        userSystem: 'three-types',
        database: 'mysql',
        seedTheme: 'general',
        modules: {
            shoppingCart: true, homeCarousel: true, floorModules: true,
            signalRChat: true, productReviews: true, coupons: true,
            emailNotification: true, dataCharts: true, favorites: true,
            captcha: true, dataExport: true, browsingHistory: true,
            rememberMe: true, passwordEncryption: true,
            notificationCenter: true, recycleBin: true,
            payment: 'sandbox'
        }
    };
}
