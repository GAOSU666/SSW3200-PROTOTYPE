param(
  [int]$Port = 8080,
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$prefix = "http://localhost:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
} catch {
  Write-Host ""
  Write-Host "Could not start the demo server on $prefix" -ForegroundColor Red
  Write-Host "The port may be in use, or Windows blocked the listener." -ForegroundColor Yellow
  Write-Host "Try another port, for example:" -ForegroundColor Yellow
  Write-Host "  powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8081" -ForegroundColor Cyan
  Write-Host ""
  Read-Host "Press Enter to close"
  exit 1
}

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.htm'  = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.gif'  = 'image/gif'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
  '.woff' = 'font/woff'
  '.woff2' = 'font/woff2'
  '.txt'  = 'text/plain; charset=utf-8'
  '.md'   = 'text/plain; charset=utf-8'
}

Write-Host ""
Write-Host "  Malaysia International Student Guide - Demo Server" -ForegroundColor Cyan
Write-Host "  Folder : $root" -ForegroundColor DarkGray
Write-Host "  URL    : $prefix" -ForegroundColor Green
Write-Host "  Stop   : press Ctrl+C in this window" -ForegroundColor DarkGray
Write-Host ""

if (-not $NoBrowser) {
  Start-Process $prefix | Out-Null
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    $bytes = $null

    try {
      $path = [Uri]::UnescapeDataString($request.Url.AbsolutePath)
      if ([string]::IsNullOrWhiteSpace($path) -or $path -eq '/') {
        $path = '/index.html'
      }

      $relative = $path.TrimStart('/') -replace '/', [IO.Path]::DirectorySeparatorChar
      $full = [IO.Path]::GetFullPath((Join-Path $root $relative))

      if (-not $full.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $bytes = [Text.Encoding]::UTF8.GetBytes('403 Forbidden')
        $response.ContentType = 'text/plain; charset=utf-8'
      } elseif (Test-Path -LiteralPath $full -PathType Leaf) {
        $ext = [IO.Path]::GetExtension($full).ToLowerInvariant()
        if ($mime.ContainsKey($ext)) {
          $response.ContentType = $mime[$ext]
        } else {
          $response.ContentType = 'application/octet-stream'
        }
        $response.Headers.Add('Cache-Control', 'no-store')
        $bytes = [IO.File]::ReadAllBytes($full)
      } else {
        $response.StatusCode = 404
        $bytes = [Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $response.ContentType = 'text/plain; charset=utf-8'
      }
    } catch {
      try {
        $response.StatusCode = 500
        $bytes = [Text.Encoding]::UTF8.GetBytes('500 Internal Server Error')
        $response.ContentType = 'text/plain; charset=utf-8'
      } catch { }
    } finally {
      try {
        if ($bytes -ne $null) {
          $response.ContentLength64 = $bytes.Length
          $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
        $response.OutputStream.Close()
        $response.Close()
      } catch { }
    }
  }
} finally {
  try { $listener.Stop() } catch { }
  try { $listener.Close() } catch { }
  Write-Host ""
  Write-Host "Demo server stopped." -ForegroundColor Yellow
}
