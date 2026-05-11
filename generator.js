const fs = require('fs-extra');
const path = require('path');
const ejs = require('ejs');
const archiver = require('archiver');
const seedData = require('./seed-data');
const utf8Decoder = new TextDecoder('utf-8', { fatal: true });
const gbDecoder = new TextDecoder('gb18030');

function stripBom(text) {
    return text.replace(/^\uFEFF/, '');
}

function readTextSmart(filePath) {
    const buffer = fs.readFileSync(filePath);
    try {
        return stripBom(utf8Decoder.decode(buffer));
    } catch (err) {
        return stripBom(gbDecoder.decode(buffer));
    }
}

async function generate(config) {
    const outputDir = path.join(__dirname, 'output', config.projectName);
    const zipPath = path.join(__dirname, 'output', `${config.projectName}.zip`);
    const templatesDir = path.join(__dirname, 'templates');

    function shouldSkipByConfig(srcPath) {
        const rel = path.relative(templatesDir, srcPath).replace(/\\/g, '/');
        const modules = config.modules || {};
        const skipRules = [
            [!modules.shoppingCart, [
                'Web/Cart.aspx.ejs',
                'Web/Cart.aspx.cs.ejs',
                'BLL/CartBLL.cs.ejs',
                'DAL/CartDAL.cs.ejs',
                'Model/CartItem.cs.ejs'
            ]],
            [!modules.homeCarousel, [
                'Web/Admin/Slides.aspx.ejs',
                'Web/Admin/Slides.aspx.cs.ejs',
                'BLL/SlideBLL.cs.ejs',
                'DAL/SlideDAL.cs.ejs',
                'Model/Slide.cs.ejs'
            ]],
            [!modules.coupons, [
                'Web/Admin/Coupons.aspx.ejs',
                'Web/Admin/Coupons.aspx.cs.ejs',
                'BLL/CouponBLL.cs.ejs',
                'DAL/CouponDAL.cs.ejs',
                'Model/Coupon.cs.ejs'
            ]],
            [!modules.signalRChat, [
                'Web/Admin/Chats.aspx.ejs',
                'Web/Admin/Chats.aspx.cs.ejs',
                'Web/Chat.aspx.ejs',
                'Web/Chat.aspx.cs.ejs',
                'Web/Startup.cs.ejs',
                'Web/ChatHub.cs.ejs',
                'Model/ChatMessage.cs.ejs'
            ]],
            [!modules.floorModules, [
                'Web/Admin/FeaturedProducts.aspx.ejs',
                'Web/Admin/FeaturedProducts.aspx.cs.ejs',
                'Model/FeaturedProduct.cs.ejs'
            ]],
            [!modules.emailNotification, [
                'Web/Admin/EmailTemplates.aspx.ejs',
                'Web/Admin/EmailTemplates.aspx.cs.ejs',
                'Web/EmailService.cs.ejs',
                'BLL/EmailBLL.cs.ejs',
                'DAL/EmailDAL.cs.ejs'
            ]],
            [config.architecture !== 'two-layer', [
                'Web/EmailService.cs.ejs'
            ]],
            [!modules.productReviews, [
                'Web/Admin/Reviews.aspx.ejs',
                'Web/Admin/Reviews.aspx.cs.ejs',
                'Model/ProductReview.cs.ejs'
            ]],
            [!modules.captcha, [
                'Web/Captcha.ashx.ejs'
            ]],
            [modules.payment !== 'sandbox', [
                'Web/AlipaySandboxService.cs.ejs'
            ]],
            [!modules.notificationCenter, [
                'Web/Admin/Notifications.aspx.ejs',
                'Web/Admin/Notifications.aspx.cs.ejs',
                'DAL/NotificationDAL.cs.ejs',
                'BLL/NotificationBLL.cs.ejs'
            ]],
            [!modules.recycleBin, [
                'Web/Admin/RecycleBin.aspx.ejs',
                'Web/Admin/RecycleBin.aspx.cs.ejs'
            ]],
            [config.userSystem !== 'three-types', [
                'Web/MerchantApply.aspx.ejs',
                'Web/MerchantApply.aspx.cs.ejs',
                'Web/Admin/MerchantApplications.aspx.ejs',
                'Web/Admin/MerchantApplications.aspx.cs.ejs'
            ]]
        ];

        return skipRules.some(([condition, files]) => condition && files.includes(rel));
    }

    // Clean output dir. Some Windows environments keep generated files locked; in that case
    // overwrite known templates and leave stale files unreferenced by the project files.
    await fs.ensureDir(outputDir);
    try {
        await fs.emptyDir(outputDir);
    } catch (err) {
        console.warn(`Warning: could not fully clean ${outputDir}. Existing generated files will be overwritten where possible.`);
    }

    // Helper to conditionally copy and parse
    async function processDirectory(src, dest) {
        if (!fs.existsSync(src)) return;
        const entries = await fs.readdir(src, { withFileTypes: true });

        for (const entry of entries) {
            const srcPath = path.join(src, entry.name);
            const relPath = path.relative(templatesDir, srcPath).replace(/\\/g, '/');
            if (entry.isDirectory() && config.architecture === 'two-layer' && relPath === 'BLL') {
                continue;
            }
            if (entry.isFile() && shouldSkipByConfig(srcPath)) {
                continue;
            }
            let destName = entry.name.replace('.ejs', '');
            
            // Conditional database generation
            if (config.database === 'mysql' && entry.name === 'SqlHelper.cs.ejs') {
                continue;
            }
            if (config.database === 'sqlserver' && entry.name === 'MySqlHelper.cs.ejs') {
                continue;
            }

            // Project name replacement in filenames
            destName = destName.replace('ProjectName', config.projectName);
            
            const destPath = path.join(dest, destName);

            if (entry.isDirectory()) {
                await fs.ensureDir(destPath);
                await processDirectory(srcPath, destPath);
            } else {
                // Read and template
                if (entry.name.endsWith('.ejs')) {
                    const templateContent = readTextSmart(srcPath);
                    try {
                        const rendered = ejs.render(
                            templateContent,
                            {
                                config,
                                projectName: config.projectName,
                                seed: seedData.generateSeedInserts(config.seedTheme || 'general', {
                                    includeMerchantId: config.userSystem === 'three-types',
                                    merchantId: 3
                                })
                            },
                            { delimiter: '$' }
                        );
                        let finalRendered = rendered;
                        if (destName === 'schema_sqlserver.sql' || destName === 'schema_mysql.sql') {
                            const databaseType = destName === 'schema_sqlserver.sql' ? 'sqlserver' : 'mysql';
                            const extraSeedSql = seedData.generateBackOfficeSeedSql(config, databaseType);
                            if (extraSeedSql && extraSeedSql.trim()) {
                                finalRendered += `\n\n${extraSeedSql}\n`;
                            }
                        }
                        const bom = destPath.endsWith('.sql') ? '' : '\ufeff';
                        await fs.writeFile(destPath, bom + finalRendered, 'utf8');
                    } catch(err) {
                        console.error(`Error processing template ${srcPath}:`, err);
                    }
                } else {
                    await fs.copy(srcPath, destPath);
                }
            }
        }
    }

    console.log('Processing templates...');
    await processDirectory(templatesDir, outputDir);
    await copyRuntimeDatabaseScript(outputDir, config);
    await applyTwoLayerWebDalMode(path.join(outputDir, 'Web'), config);
    await generateWebFormsDesigners(path.join(outputDir, 'Web'), config.projectName);

    console.log('Zipping output...');
    await new Promise((resolve, reject) => {
        const output = fs.createWriteStream(zipPath);
        const archive = archiver('zip', { zlib: { level: 9 } });

        output.on('close', resolve);
        archive.on('error', reject);

        archive.pipe(output);
        archive.directory(outputDir, config.projectName);
        archive.finalize();
    });
}

async function copyRuntimeDatabaseScript(outputDir, config) {
    const databaseFileName = config.database === 'mysql' ? 'schema_mysql.sql' : 'schema_sqlserver.sql';
    const sourcePath = path.join(outputDir, 'Database', databaseFileName);
    const webAppDataDir = path.join(outputDir, 'Web', 'App_Data');
    const targetPath = path.join(webAppDataDir, databaseFileName);

    if (!fs.existsSync(sourcePath)) return;

    await fs.ensureDir(webAppDataDir);
    await fs.copy(sourcePath, targetPath, { overwrite: true });
}

async function applyTwoLayerWebDalMode(webDir, config) {
    if (config.architecture !== 'two-layer' || !fs.existsSync(webDir)) return;

    const projectName = config.projectName;
    const replacements = new Map([
        ['ProductBLL', 'ProductDAL'],
        ['CategoryBLL', 'CategoryDAL'],
        ['CartBLL', 'CartDAL'],
        ['OrderBLL', 'OrderDAL'],
        ['UserBLL', 'UserDAL'],
        ['SlideBLL', 'SlideDAL'],
        ['CouponBLL', 'CouponDAL'],
        ['ReportBLL', 'ReportDAL'],
        ['ChatBLL', 'ChatDAL'],
        ['EmailBLL', 'EmailService'],
        ['ForecastBLL', 'ForecastDAL'],
        ['NotificationBLL', 'NotificationDAL'],
        ['forecastBLL', 'forecastDAL'],
        ['notificationBLL', 'notificationDAL'],
        ['productBLL', 'productDAL'],
        ['categoryBLL', 'categoryDAL'],
        ['cartBLL', 'cartDAL'],
        ['orderBLL', 'orderDAL'],
        ['userBLL', 'userDAL'],
        ['slideBLL', 'slideDAL'],
        ['couponBLL', 'couponDAL'],
        ['reportBLL', 'reportDAL'],
        ['chatBLL', 'chatDAL'],
        ['emailBLL', 'emailService']
    ]);
    const bllUsing = `using ${projectName}.BLL;`;
    const dalUsing = `using ${projectName}.DAL;`;
    const files = [];

    async function collect(dir) {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                await collect(fullPath);
            } else if (/\.cs$/i.test(entry.name)) {
                files.push(fullPath);
            }
        }
    }

    await collect(webDir);

    for (const filePath of files) {
        let content = await fs.readFile(filePath, 'utf8');
        let touched = false;

        for (const [bllName, dalName] of replacements.entries()) {
            if (content.includes(bllName)) {
                content = content.split(bllName).join(dalName);
                touched = true;
            }
        }

        if (!touched) continue;

        if (!content.includes(dalUsing)) {
            content = content.replace(/\r?\nnamespace /, `\r\n${dalUsing}\r\n\r\nnamespace `);
        }

        if (content.includes('EmailService')) {
            const webUsing = `using ${projectName}.Web;`;
            if (!content.includes(webUsing)) {
                content = content.replace(/\r?\nnamespace /, `\r\n${webUsing}\r\n\r\nnamespace `);
            }
        }

        content = content.replace(new RegExp(`\\r?\\n${escapeRegExp(bllUsing)}`), '');

        await fs.writeFile(filePath, content, 'utf8');
    }
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getDesignerType(prefix, tagName) {
    const webControls = {
        Button: 'System.Web.UI.WebControls.Button',
        Content: 'System.Web.UI.WebControls.Content',
        CheckBox: 'System.Web.UI.WebControls.CheckBox',
        FileUpload: 'System.Web.UI.WebControls.FileUpload',
        ContentPlaceHolder: 'System.Web.UI.WebControls.ContentPlaceHolder',
        DropDownList: 'System.Web.UI.WebControls.DropDownList',
        GridView: 'System.Web.UI.WebControls.GridView',
        HiddenField: 'System.Web.UI.WebControls.HiddenField',
        HyperLink: 'System.Web.UI.WebControls.HyperLink',
        Image: 'System.Web.UI.WebControls.Image',
        Label: 'System.Web.UI.WebControls.Label',
        Literal: 'System.Web.UI.WebControls.Literal',
        LoginName: 'System.Web.UI.WebControls.LoginName',
        LoginStatus: 'System.Web.UI.WebControls.LoginStatus',
        LoginView: 'System.Web.UI.WebControls.LoginView',
        Panel: 'System.Web.UI.WebControls.Panel',
        RadioButtonList: 'System.Web.UI.WebControls.RadioButtonList',
        Repeater: 'System.Web.UI.WebControls.Repeater',
        TextBox: 'System.Web.UI.WebControls.TextBox'
    };

    if (prefix === 'asp') {
        return webControls[tagName] || 'System.Web.UI.Control';
    }

    if (tagName.toLowerCase() === 'form') {
        return 'System.Web.UI.HtmlControls.HtmlForm';
    }

    return 'System.Web.UI.HtmlControls.HtmlGenericControl';
}

async function generateWebFormsDesigners(webDir, projectName) {
    if (!fs.existsSync(webDir)) return;
    const files = [];

    async function collect(dir) {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                await collect(fullPath);
            } else if (/\.(aspx|master)$/i.test(entry.name)) {
                files.push(fullPath);
            }
        }
    }

    await collect(webDir);

    for (const filePath of files) {
        const content = await fs.readFile(filePath, 'utf8');
        const inheritsMatch = content.match(/Inherits\s*=\s*"([^"]+)"/i);
        if (!inheritsMatch) continue;

        const fullClassName = inheritsMatch[1];
        const lastDot = fullClassName.lastIndexOf('.');
        const ns = fullClassName.substring(0, lastDot);
        const className = fullClassName.substring(lastDot + 1);
        const controls = new Map();
        const tagRegex = /<(?:(asp):([A-Za-z0-9]+)|([A-Za-z][A-Za-z0-9]*))\b[^>]*>/g;
        let match;

        while ((match = tagRegex.exec(content)) !== null) {
            const tag = match[0];
            if (!/runat\s*=\s*["']server["']/i.test(tag)) continue;
            const idMatch = tag.match(/\bID\s*=\s*["']([^"']+)["']/i) || tag.match(/\bid\s*=\s*["']([^"']+)["']/i);
            if (!idMatch) continue;
            const id = idMatch[1];
            if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(id)) continue;
            controls.set(id, getDesignerType(match[1], match[2] || match[3] || 'div'));
        }

        const declarations = Array.from(controls.entries())
            .map(([id, type]) => `        protected global::${type} ${id};`)
            .join('\r\n');

        const designer = `//------------------------------------------------------------------------------\r\n// <auto-generated>\r\n//     此文件由商城代码生成器根据 WebForms 标记自动生成。\r\n// </auto-generated>\r\n//------------------------------------------------------------------------------\r\n\r\nnamespace ${ns}\r\n{\r\n    public partial class ${className}\r\n    {\r\n${declarations}\r\n    }\r\n}\r\n`;
        await fs.writeFile(filePath + '.designer.cs', '\ufeff' + designer, 'utf8');
    }
}

module.exports = generate;
