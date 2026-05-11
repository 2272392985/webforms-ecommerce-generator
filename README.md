# ASP.NET WebForms E-commerce Generator

This is a Node.js CLI tool that generates a complete ASP.NET WebForms E-commerce solution based on your configuration.

## Prerequisites
- Node.js (v14 or higher)
- Visual Studio 2022 (to run the generated solution)
- SQL Server or MySQL

## Installation
1. Navigate to this directory in your terminal.
2. Run `npm install` to install the required dependencies (ejs, fs-extra, archiver).

## Configuration
Edit `config.json` to customize the generated project. You can toggle architecture types (two-layer vs three-layer), database providers, and 15 different functional modules (e.g., Shopping Cart, Home Carousel, SignalR Chat, etc.).

## Usage
Run the generator:
```bash
npm start
```
Or:
```bash
node index.js
```

## Output
The generator will read the `templates/` directory, process the `ejs` templates based on `config.json`, and output the compiled source code into the `output/` directory as both a folder and a ZIP file (`MyEcommerceStore.zip`).

## Next Steps for the Generated Project
1. Unzip the generated project.
2. Open the `.sln` file in Visual Studio.
3. Open the `Database` folder and execute the generated `.sql` script in your local database.
4. Update the `connectionString` in `Web.config` if your local database credentials differ.
5. Build with Visual Studio, or run:
```powershell
msbuild .\MyEcommerceStore.sln /restore /p:Configuration=Debug /p:Platform="Any CPU"
```
6. Press F5 to run the ASP.NET WebForms site.

## Verification
The generator emits UTF-8 BOM text files for WebForms compatibility, auto-generates `.designer.cs` files from ASPX/Master markup, and uses `PackageReference` so SignalR/Owin/MySQL dependencies can be restored by MSBuild or Visual Studio.
