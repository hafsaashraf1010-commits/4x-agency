<#
  One-off image preparation (run again only if the photo or the share design changes):
    - images/hafsa-ashraf.jpg       founder photo as a compressed JPEG (the PNG was 354 KB)
    - images/share/4x-agency-share.png  1200×630 link-preview image, rendered from build/share-image.html
#>
$ErrorActionPreference = 'Stop'
$Root = Split-Path $PSScriptRoot -Parent
Add-Type -AssemblyName System.Drawing

# Founder photo: same size, JPEG quality 85
$png = [Drawing.Image]::FromFile((Join-Path $Root 'images\hafsa-ashraf.png'))
try {
  $codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
  $params = New-Object Drawing.Imaging.EncoderParameters 1
  $params.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 85L
  $png.Save((Join-Path $Root 'images\hafsa-ashraf.jpg'), $codec, $params)
} finally { $png.Dispose() }

# Share image
$Edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
$out = Join-Path $Root 'images\share\4x-agency-share.png'
New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null
$page = ([uri](Join-Path $PSScriptRoot 'share-image.html')).AbsoluteUri
$edgeProfile = Join-Path $env:TEMP '4x-build-edge-profile'
Start-Process $Edge -ArgumentList "--headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --user-data-dir=`"$edgeProfile`" --screenshot=`"$out`" `"$page`"" -Wait -NoNewWindow -RedirectStandardError (Join-Path $env:TEMP '4x-edge.log')
Get-Item (Join-Path $Root 'images\hafsa-ashraf.jpg'), $out | ForEach-Object { '{0}: {1} KB' -f $_.Name, [math]::Round($_.Length / 1KB) }
