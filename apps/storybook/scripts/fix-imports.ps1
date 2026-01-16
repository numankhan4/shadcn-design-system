# Fix quote mismatches in TypeScript imports

$storiesPath = "d:\I2c Projects\DS Project\i2c-dsm-monorepo\apps\storybook\stories"
$files = Get-ChildItem -Path $storiesPath -Include *.tsx,*.ts -Recurse -File

$fixedCount = 0

foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    $originalContent = $content
    
    # Fix: from '@c4/reactui/xxx" -> from '@c4/reactui/xxx'
    $content = $content -replace "from\s+'@c4/reactui/([^'""]+)""", "from '@c4/reactui/`$1'"
    
    # Fix: from "@c4/reactui/xxx' -> from "@c4/reactui/xxx"
    $content = $content -replace "from\s+""@c4/reactui/([^'""]+)'", 'from "@c4/reactui/$1"'
    
    # Fix utils/cn -> lib/utils
    $content = $content -replace "@c4/reactui/utils/cn", "@c4/reactui/lib/utils"
    
    if ($content -ne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        $fixedCount++
        Write-Host "Fixed: $($file.Name)" -ForegroundColor Green
    }
}

Write-Host "`nFixed $fixedCount files" -ForegroundColor Cyan
