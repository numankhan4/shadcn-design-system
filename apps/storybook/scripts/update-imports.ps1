# Script to update relative imports to package imports in story files

$storiesPath = "d:\I2c Projects\DS Project\i2c-dsm-monorepo\apps\storybook\stories"

# Get all .tsx and .ts files recursively
$files = Get-ChildItem -Path $storiesPath -Include *.tsx,*.ts -Recurse -File

$totalFiles = 0
$updatedFiles = 0

foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw
    $originalContent = $content
    
    # Replace patterns for 3-level deep imports (stories/Components/Basic/...)
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\./components/ui/', 'from ''@c4/reactui/components/ui/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\./components/custom/', 'from ''@c4/reactui/components/custom/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\./components[''"]', 'from ''@c4/reactui/components'''
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\./utils/', 'from ''@c4/reactui/utils/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\./hooks/', 'from ''@c4/reactui/hooks/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\./lib/', 'from ''@c4/reactui/lib/'
    
    # Replace patterns for 4-level deep imports (stories/Components/hooks/ui/...)
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./components/ui/', 'from ''@c4/reactui/components/ui/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./components/custom/', 'from ''@c4/reactui/components/custom/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./hooks/', 'from ''@c4/reactui/hooks/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./utils/', 'from ''@c4/reactui/utils/'
    
    # Replace patterns for 5-level deep imports (stories/Components/Variants/...)
    # Note: Keep variant component imports local
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./\.\./components/ui/', 'from ''@c4/reactui/components/ui/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./\.\./utils/', 'from ''@c4/reactui/utils/'
    $content = $content -replace 'from\s+[''"]\.\.\/\.\.\/\.\.\/\.\./\.\./hooks/', 'from ''@c4/reactui/hooks/'
    
    # Replace paths in code strings (for code examples in stories)
    $content = $content -replace 'import\s+\{([^}]+)\}\s+from\s+[''"]\.\.\/\.\.\/\.\./components/ui/([^''"]+)[''"]', 'import {$1} from ''@c4/reactui/components/ui/$2'''
    $content = $content -replace 'import\s+\{([^}]+)\}\s+from\s+[''"]\.\.\/\.\.\/\.\./components/custom/([^''"]+)[''"]', 'import {$1} from ''@c4/reactui/components/custom/$2'''
    
    # Replace in code: ` strings
    $content = $content -replace '`import\s+\{([^}]+)\}\s+from\s+[''"]\.\.\/\.\.\/\.\./components/ui/([^''"]+)[''"]', '`import {$1} from ''@c4/reactui/components/ui/$2'''
    
    if ($content -ne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        $updatedFiles++
        Write-Host "Updated: $($file.FullName)" -ForegroundColor Green
    }
    
    $totalFiles++
}

Write-Host "`nSummary:" -ForegroundColor Cyan
Write-Host "Total files processed: $totalFiles" -ForegroundColor White
Write-Host "Files updated: $updatedFiles" -ForegroundColor Green
