<#
.SYNOPSIS
    Builds the HaBorer Docker image, runs it, waits for it to come up, then opens it in Chrome.
    Nothing is installed on the host besides Docker itself.
#>
param(
    [switch]$NoBrowser,
    [int]$Port = 3300
)

$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$env:HABORER_PORT = "$Port"
$AppUrl = "http://localhost:$Port"

Write-Host "Checking Docker..." -ForegroundColor Cyan
try {
    docker info *> $null
    if ($LASTEXITCODE -ne 0) { throw "docker info failed" }
} catch {
    Write-Host "Docker doesn't seem to be running. Start Docker Desktop and try again." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path ".env.local")) {
    Write-Host "No .env.local found - creating one from .env.local.example." -ForegroundColor Yellow
    Copy-Item ".env.local.example" ".env.local"
    Write-Host "Add your GEMINI_API_KEY to .env.local, then re-run .\scripts\start.ps1" -ForegroundColor Yellow
    exit 1
}

Write-Host "Building image and starting container (this can take a minute the first time)..." -ForegroundColor Cyan
docker compose up -d --build
if ($LASTEXITCODE -ne 0) {
    Write-Host "docker compose up failed - see output above." -ForegroundColor Red
    exit 1
}

Write-Host "Waiting for the app to respond at $AppUrl ..." -ForegroundColor Cyan
$ready = $false
for ($i = 0; $i -lt 90; $i++) {
    try {
        $resp = Invoke-WebRequest -Uri $AppUrl -UseBasicParsing -TimeoutSec 2
        if ($resp.StatusCode -eq 200) { $ready = $true; break }
    } catch {}
    Start-Sleep -Seconds 1
}

if (-not $ready) {
    Write-Host "App didn't respond in time. Check logs with: docker compose logs -f" -ForegroundColor Red
    exit 1
}

Write-Host "HaBorer is up at $AppUrl" -ForegroundColor Green

if (-not $NoBrowser) {
    $chromeCandidates = @(
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    )
    $chrome = $chromeCandidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1

    if ($chrome) {
        Start-Process -FilePath $chrome -ArgumentList "--new-window", $AppUrl
    } else {
        Write-Host "Chrome wasn't found in the usual install locations - opening your default browser instead." -ForegroundColor Yellow
        Start-Process $AppUrl
    }
}

Write-Host "Run .\scripts\stop.ps1 when you're done to kill the container." -ForegroundColor DarkGray
