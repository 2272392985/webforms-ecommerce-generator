$MSBuild = "C:\Program Files\Microsoft Visual Studio\18\Community\MSBuild\Current\Bin\MSBuild.exe"
$Root = $PSScriptRoot
$OutputRoot = Join-Path $Root "output\verify_builds"
$ResultsFile = Join-Path $OutputRoot "results.json"
New-Item -ItemType Directory -Force -Path $OutputRoot | Out-Null

$Configs = @(
    @{ Label="2L_EmailOn";        Arch="two-layer";   DB="sqlserver"; User="two-types";   Cart=$true;  Email=$true;  SigR=$true;  Rev=$true },
    @{ Label="2L_EmailOff";       Arch="two-layer";   DB="sqlserver"; User="two-types";   Cart=$true;  Email=$false; SigR=$true;  Rev=$true },
    @{ Label="3L_SQLServer";      Arch="three-layer"; DB="sqlserver"; User="two-types";   Cart=$true;  Email=$true;  SigR=$true;  Rev=$true },
    @{ Label="3L_MySQL";          Arch="three-layer"; DB="mysql";     User="two-types";   Cart=$true;  Email=$true;  SigR=$true;  Rev=$true },
    @{ Label="3L_NoCart";         Arch="three-layer"; DB="sqlserver"; User="two-types";   Cart=$false; Email=$true;  SigR=$true;  Rev=$true },
    @{ Label="3L_3Types";         Arch="three-layer"; DB="sqlserver"; User="three-types"; Cart=$true;  Email=$true;  SigR=$true;  Rev=$true },
    @{ Label="3L_NoSignalR";      Arch="three-layer"; DB="sqlserver"; User="two-types";   Cart=$true;  Email=$true;  SigR=$false; Rev=$true },
    @{ Label="3L_NoReviews";      Arch="three-layer"; DB="sqlserver"; User="two-types";   Cart=$true;  Email=$true;  SigR=$true;  Rev=$false },
    @{ Label="3L_MySQL_3Types";   Arch="three-layer"; DB="mysql";     User="three-types"; Cart=$true;  Email=$true;  SigR=$true;  Rev=$true },
    @{ Label="2L_MySQL_3Types";   Arch="two-layer";   DB="mysql";     User="three-types"; Cart=$true;  Email=$true;  SigR=$true;  Rev=$true }
)

$Results = @()

foreach ($cfg in $Configs) {
    $label = $cfg.Label
    $safeName = "V_" + $label
    
    Write-Host "========================================"
    Write-Host "[$label] Generating..."
    Write-Host "========================================"

    $configObj = @{
        projectName = $safeName
        architecture = $cfg.Arch
        userSystem = $cfg.User
        database = $cfg.DB
        modules = @{
            passwordEncryption = $true
            shoppingCart = $cfg.Cart
            homeCarousel = $true
            floorModules = $true
            signalRChat = $cfg.SigR
            productReviews = $cfg.Rev
            coupons = $true
            payment = "sandbox"
            emailNotification = $cfg.Email
            dataCharts = $true
            favorites = $true
            captcha = $true
            dataExport = $true
            browsingHistory = $true
            rememberMe = $true
        }
    }

    $configObj | ConvertTo-Json -Depth 4 | Set-Content -Path (Join-Path $Root "config.json") -Encoding UTF8

    $genOut = & node index.js 2>&1
    $genOk = ($LASTEXITCODE -eq 0)

    $sln = Join-Path $Root "output\$safeName\$safeName.sln"
    $buildOk = $false
    $warnings = 0
    $errors = 0
    $note = ""

    if ($genOk -and (Test-Path $sln)) {
        Write-Host "[$label] Building..."
        $buildOut = & $MSBuild $sln /restore /p:Configuration=Debug /p:Platform="Any CPU" /nologo 2>&1
        $buildOk = ($LASTEXITCODE -eq 0)

        $warnMatch = $buildOut | Select-String -Pattern "(\d+)\s*\u4e2a\u8b66\u544a" | Select-Object -Last 1
        $errMatch = $buildOut | Select-String -Pattern "(\d+)\s*\u4e2a\u9519\u8bef" | Select-Object -Last 1
        
        if ($warnMatch) { $warnings = [int]($warnMatch.Matches[0].Groups[1].Value) }
        if ($errMatch) { $errors = [int]($errMatch.Matches[0].Groups[1].Value) }
        
        $summary = $buildOut | Select-String -Pattern "(Build succeeded|Build FAILED|succeeded|failed|error CS)" 
        $note = ($summary -join " | ")
    } else {
        $note = "GEN_FAIL or SLN missing"
    }

    $status = if ($buildOk) { "PASS" } elseif ($genOk) { "BUILD_FAIL" } else { "GEN_FAIL" }

    $row = [PSCustomObject]@{
        Label = $label
        Architecture = $cfg.Arch
        Database = $cfg.DB
        UserTypes = $cfg.User
        Cart = $cfg.Cart
        Email = $cfg.Email
        SignalR = $cfg.SigR
        Reviews = $cfg.Rev
        Generate = if ($genOk) { "OK" } else { "FAIL" }
        Build = if ($buildOk) { "OK" } else { "FAIL" }
        Warnings = $warnings
        Errors = $errors
        Status = $status
        Note = $note
    }

    $Results += $row
    Write-Host "  => $status  Warnings=$warnings Errors=$errors"
    Write-Host ""
}

$Results | ConvertTo-Json -Depth 3 | Set-Content -Path $ResultsFile -Encoding UTF8

Write-Host ""
Write-Host "========== SUMMARY =========="
$Results | Format-Table Label, Architecture, Database, UserTypes, Cart, Email, SignalR, Reviews, Generate, Build -AutoSize
Write-Host "Full results: $ResultsFile"
