# Fix quote mismatches in TypeScript imports

$storiesPath = "d:\I2c Projects\DS Project\i2c-dsm-monorepo\apps\storybook\stories"
$files = Get-ChildItem -Path $storiesPath -Include *.tsx,*.ts -Recurse -File

$fixedCount = 0
$totalFiles = $files.Count

Write-Host "Scanning $totalFiles files..." -ForegroundColor Cyan

foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw -ErrorAction SilentlyContinue
    
    if (-not $content) { continue }
    
    $originalContent = $content
    
    # Fix: from '@c4/reactui/xxx" -> from '@c4/reactui/xxx'
    $content = $content -replace "from\s+'@c4/reactui/([^']+)""", "from '@c4/reactui/`$1'"
    
    # Fix: from "@c4/reactui/xxx' -> from "@c4/reactui/xxx"
    $content = $content -replace "from\s+""@c4/reactui/([^""]+)'", 'from "@c4/reactui/$1"'
    
    # Fix utils/cn -> lib/utils
    $content = $content -replace "@c4/reactui/utils/cn", "@c4/reactui/lib/utils"
    
    # Fix any other @c4 package quote mismatches
    $content = $content -replace "from\s+'@c4/([^']+)""", "from '@c4/`$1'"
    $content = $content -replace "from\s+""@c4/([^""]+)'", 'from "@c4/$1"'
    
    # Fix component path quote mismatches
    $content = $content -replace "from\s+'([./]+components/[^']+)""", "from '`$1'"
    $content = $content -replace "from\s+""([./]+components/[^""]+)'", 'from "$1"'
    
    if ($content -ne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        $fixedCount++
        Write-Host "✓ $($file.Name)" -ForegroundColor Green
    }
}

Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "Fixed $fixedCount of $totalFiles files" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
