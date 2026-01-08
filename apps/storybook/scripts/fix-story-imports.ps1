# Fix story file imports after migration from reactui to storybook app
param(
    [string[]]$Files
)

foreach ($file in $Files) {
    Write-Host "Processing $file..."
    
    # Read file line by line to preserve exact formatting
    $lines = Get-Content $file -Encoding UTF8
    $updated = $false
    
    for ($i = 0; $i < $lines.Count; $i++) {
        $line = $lines[$i]
        
        # Only process import lines
        if ($line -match '^import .* from ') {
            $original = $line
            
            # Replace relative component paths
            $line = $line -replace "from ['\`"]\.\.\/\.\.\/\.\.\/components\/ui\/([^'\`"]+)['\`"]", "from '@c4/reactui/components/ui/`$1'"
            
            # Replace relative hook paths
            $line = $line -replace "from ['\`"]\.\.\/\.\.\/\.\.\/hooks\/([^'\`"]+)['\`"]", "from '@c4/reactui/hooks/`$1'"
            
            # Replace utils/cn paths
            $line = $line -replace "from ['\`"]\.\.\/\.\.\/\.\.\/utils\/cn['\`"]", "from '@c4/reactui/lib/utils'"
            $line = $line -replace "from ['\`"]\.\.\/\.\.\/\.\.\/lib\/utils['\`"]", "from '@c4/reactui/lib/utils'"
            
            if ($line -ne $original) {
                $lines[$i] = $line
                $updated = $true
                Write-Host "  Updated: $original"
                Write-Host "       To: $line"
            }
        }
    }
    
    if ($updated) {
        $lines | Set-Content $file -Encoding UTF8
        Write-Host "✓ Updated $file"
    } else {
        Write-Host "- No changes needed for $file"
    }
}
