<#
.SYNOPSIS
    Kills and removes the HaBorer container.
#>
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

Write-Host "Stopping and removing the HaBorer container..." -ForegroundColor Cyan
docker compose down
if ($LASTEXITCODE -ne 0) {
    Write-Host "docker compose down reported an error - the container may not have been running." -ForegroundColor Yellow
    exit 1
}
Write-Host "Container stopped." -ForegroundColor Green
