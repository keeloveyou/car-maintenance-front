# 创建简单的占位图标文件
# 这些是 1x1 像素的透明 PNG 文件，仅用于占位

$iconDir = "d:\KeeZ\AI-Pro\Homie-car-maintenance\miniprogram\assets\icons"

# 1x1 透明 PNG 的 Base64
$transparentPng = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
$pngBytes = [System.Convert]::FromBase64String($transparentPng)

$icons = @(
    "home.png",
    "home-active.png",
    "maintenance.png",
    "maintenance-active.png",
    "expense.png",
    "expense-active.png",
    "profile.png",
    "profile-active.png"
)

foreach ($icon in $icons) {
    $path = Join-Path $iconDir $icon
    [System.IO.File]::WriteAllBytes($path, $pngBytes)
    Write-Host "Created: $path"
}

Write-Host "All icons created successfully!"
