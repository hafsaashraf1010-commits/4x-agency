<#
  4X Agency: build the live site into docs/ (the folder GitHub Pages serves).

  Run after changing any page, content.js, site.js or the styles:
      powershell -ExecutionPolicy Bypass -File build\build.ps1

  What it does
    1. Opens every page in headless Microsoft Edge with ?prerender and saves the finished HTML,
       so search engines and AI crawlers can read the content without running JavaScript.
       seo.js adds the schema, canonical and link-preview tags during this pass.
    2. Compiles the Tailwind styles into one small file (docs/assets/site.css), replacing the
       280 KB in-browser Tailwind program.
    3. Copies scripts and images, and writes sitemap.xml, robots.txt and llms.txt.

  The source pages in the project folder still work on their own for local editing.
#>
$ErrorActionPreference = 'Stop'
$Root = Split-Path $PSScriptRoot -Parent
$Docs = Join-Path $Root 'docs'
$Gen  = Join-Path $PSScriptRoot '.gen'
$Tw   = Join-Path $PSScriptRoot 'bin\tailwindcss.exe'
$TwVersion = 'v4.3.5'
$Utf8 = New-Object System.Text.UTF8Encoding($false)
$Edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $Edge) { throw 'Microsoft Edge was not found.' }

if (-not (Test-Path $Tw)) {
  Write-Host "Downloading Tailwind CSS $TwVersion build tool..."
  New-Item -ItemType Directory -Force (Split-Path $Tw) | Out-Null
  $ProgressPreference = 'SilentlyContinue'
  Invoke-WebRequest "https://github.com/tailwindlabs/tailwindcss/releases/download/$TwVersion/tailwindcss-windows-x64.exe" -OutFile $Tw -UseBasicParsing
}

$siteJs  = [IO.File]::ReadAllText((Join-Path $Root 'site.js'), $Utf8)
$SiteUrl = [regex]::Match($siteJs, "siteUrl:\s*'([^']+)'").Groups[1].Value.TrimEnd('/') + '/'
$BasePath = ([uri]$SiteUrl).AbsolutePath          # e.g. /4x-agency/
$RootUrl  = ([uri]$Root).AbsoluteUri.TrimEnd('/') + '/'   # file:///D:/.../4x-agency-hello-world/

# ---------- Fresh output folders ----------
if (Test-Path $Docs) { Remove-Item -Recurse -Force $Docs }
foreach ($d in @($Docs, "$Docs\courses", "$Docs\assets", $Gen)) { New-Item -ItemType Directory -Force $d | Out-Null }

# ---------- 1. Prerender every page ----------
$pages = @(Get-ChildItem $Root -Filter *.html) + @(Get-ChildItem (Join-Path $Root 'courses') -Filter *.html)
$edgeProfile = Join-Path $env:TEMP '4x-build-edge-profile'
$llms = $null
foreach ($p in $pages) {
  $rel = $p.FullName.Substring($Root.Length + 1).Replace('\', '/')
  $prefix = if ($rel -eq '404.html') { $BasePath } else { '../' * ($rel.Split('/').Count - 1) }
  $dumpFile = Join-Path $Gen 'dump.html'
  # The Tailwind CDN is blocked during this pass: the compiled site.css replaces it.
  $edgeArgs = @('--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
            "--user-data-dir=`"$edgeProfile`"", '"--host-resolver-rules=MAP cdn.jsdelivr.net ~NOTFOUND"',
            '--virtual-time-budget=3000', '--dump-dom', "`"$RootUrl$($rel)?prerender`"")
  $proc = Start-Process $Edge -ArgumentList ($edgeArgs -join ' ')-RedirectStandardOutput $dumpFile -RedirectStandardError (Join-Path $Gen 'edge.log') -Wait -PassThru -NoNewWindow
  $h = [IO.File]::ReadAllText($dumpFile, $Utf8)
  if ($proc.ExitCode -ne 0 -or $h.Length -lt 1000) { throw "Prerender failed for $rel" }

  # Build-only pieces out; the compiled stylesheet in
  $h = [regex]::Replace($h, '\s*<script src="https://cdn\.jsdelivr\.net/npm/@tailwindcss/browser@4"></script>', '')
  $h = [regex]::Replace($h, '\s*<script src="[^"]*seo\.js"></script>', '')
  $h = [regex]::Replace($h, '\s*<style>[\s\S]*?</style>', '')
  $m = [regex]::Match($h, '<script type="text/plain" id="llms-txt">([\s\S]*?)</script>')
  if ($m.Success) { $llms = [Net.WebUtility]::HtmlDecode($m.Groups[1].Value); $h = $h.Remove($m.Index, $m.Length) }

  # Absolute file:// links from the build pass become relative links
  $h = $h.Replace($RootUrl, $prefix)
  if ($rel -eq '404.html') {   # served at any address, so every link starts from the site root
    $h = [regex]::Replace($h, '(href|src)="(?!https?:|#|mailto:|tel:|data:|/)', "`$1=`"$BasePath")
  }
  $h = [regex]::Replace($h, '<html\b', '<html data-static=""', 1)
  $h = [regex]::Replace($h, '<link rel="stylesheet" href="([^"]*)motion\.css">', '<link rel="stylesheet" href="$1assets/site.css">' + "`n  " + '<link rel="stylesheet" href="$1motion.css">')
  $h = [regex]::Replace($h, '<script src="([^"]*(?:content|motion|booking)\.js)"></script>', '<script src="$1" defer></script>')
  if ($h -match 'file:///') { throw "A local file link was left in $rel" }

  [IO.File]::WriteAllText((Join-Path $Docs $rel), $h, $Utf8)
  Write-Host "  built $rel"
}

# ---------- 2. Compiled styles (only the classes the site uses) ----------
$theme = [regex]::Match($siteJs, 'theme\.textContent = `([\s\S]*?)`;').Groups[1].Value
if (-not $theme) { throw 'Theme not found in site.js' }
$twInput = @"
@import "tailwindcss" source(none);
@source "../../docs/**/*.html";
@source "../../site.js";
@source "../../content.js";
@source "../../booking.js";
@source "../../motion.js";
$theme
"@
[IO.File]::WriteAllText((Join-Path $Gen 'input.css'), $twInput, $Utf8)
$ErrorActionPreference = 'Continue'   # Tailwind prints its banner on stderr
$twLog = & $Tw -i (Join-Path $Gen 'input.css') -o (Join-Path $Docs 'assets\site.css') --minify 2>&1 | Out-String
$ErrorActionPreference = 'Stop'
if ($LASTEXITCODE -ne 0 -or -not (Test-Path (Join-Path $Docs 'assets\site.css'))) { throw "Tailwind failed:`n$twLog" }

# ---------- 3. Scripts, icons and the images the pages use ----------
foreach ($f in 'site.js', 'content.js', 'motion.js', 'motion.css', 'booking.js', 'favicon.ico', 'site.webmanifest') {
  Copy-Item (Join-Path $Root $f) (Join-Path $Docs $f)
}
$used = Get-ChildItem $Docs -Recurse -Include *.html, *.js, *.webmanifest |
  ForEach-Object { [regex]::Matches([IO.File]::ReadAllText($_.FullName, $Utf8), 'images/[\w./-]+\.(?:png|jpe?g|webp|svg|ico)') } |
  ForEach-Object { $_.Value } | Sort-Object -Unique
$used += 'images/share/4x-agency-share.png'
foreach ($img in ($used | Sort-Object -Unique)) {
  $src = Join-Path $Root $img
  if (Test-Path $src) {
    $dest = Join-Path $Docs $img
    New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
    Copy-Item $src $dest
  }
}

# ---------- Version stamps: browsers cache files for 10 minutes, so each link carries ?v=<content hash>
# and a returning visitor gets the new styles and scripts as soon as they change.
$md5 = [Security.Cryptography.MD5]::Create()
$stamp = @{}
foreach ($f in 'assets/site.css', 'site.js', 'content.js', 'motion.js', 'motion.css', 'booking.js') {
  $hash = $md5.ComputeHash([IO.File]::ReadAllBytes((Join-Path $Docs $f)))
  $stamp[$f] = ([BitConverter]::ToString($hash) -replace '-', '').Substring(0, 10).ToLower()
}
Get-ChildItem $Docs -Recurse -Filter *.html | ForEach-Object {
  $h = [IO.File]::ReadAllText($_.FullName, $Utf8)
  $h = [regex]::Replace($h, '(src|href)="([^"]*?)(assets/site\.css|site\.js|content\.js|motion\.js|motion\.css|booking\.js)"', {
    param($m) "$($m.Groups[1].Value)=`"$($m.Groups[2].Value)$($m.Groups[3].Value)?v=$($stamp[$m.Groups[3].Value])`""
  })
  [IO.File]::WriteAllText($_.FullName, $h, $Utf8)
}

# ---------- 4. sitemap.xml, robots.txt, llms.txt ----------
$today = Get-Date -Format 'yyyy-MM-dd'
$urls = $pages | ForEach-Object { $_.FullName.Substring($Root.Length + 1).Replace('\', '/') } | Where-Object { $_ -ne '404.html' } |
  ForEach-Object {
    $loc = if ($_ -eq 'index.html') { $SiteUrl } else { $SiteUrl + $_ }
    "  <url><loc>$loc</loc><lastmod>$today</lastmod></url>"
  }
$sitemap = "<?xml version=`"1.0`" encoding=`"UTF-8`"?>`n<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`">`n$($urls -join "`n")`n</urlset>`n"
[IO.File]::WriteAllText((Join-Path $Docs 'sitemap.xml'), $sitemap, $Utf8)
# Search engines and AI crawlers are all welcome.
[IO.File]::WriteAllText((Join-Path $Docs 'robots.txt'), "User-agent: *`nAllow: /`n`nSitemap: ${SiteUrl}sitemap.xml`n", $Utf8)
if ($llms) { [IO.File]::WriteAllText((Join-Path $Docs 'llms.txt'), $llms, $Utf8) }
[IO.File]::WriteAllText((Join-Path $Docs '.nojekyll'), '', $Utf8)

$kb = [math]::Round(((Get-ChildItem $Docs -Recurse -File | Measure-Object Length -Sum).Sum) / 1KB)
Write-Host "Done: $($pages.Count) pages built into docs/ ($kb KB). site.css: $([math]::Round((Get-Item "$Docs\assets\site.css").Length / 1KB)) KB"
