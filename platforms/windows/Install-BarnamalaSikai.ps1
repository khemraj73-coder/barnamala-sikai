# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
[CmdletBinding()]
param([switch]$AllUsers)
$ErrorActionPreference = 'Stop'
$appName = 'Barnamala Sikai'
$appUrl = 'https://khemraj73-coder.github.io/barnamala-sikai/'
$edgeCandidates = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
)
$edge = $edgeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) {
  Write-Host 'Microsoft Edge was not found. Install the current Microsoft Edge browser, then run this installer again.' -ForegroundColor Yellow
  exit 1
}
$shortcutRoot = if ($AllUsers) { Join-Path $env:ProgramData 'Microsoft\Windows\Start Menu\Programs' } else { [Environment]::GetFolderPath('Programs') }
$desktopRoot = if ($AllUsers) { [Environment]::GetFolderPath('CommonDesktopDirectory') } else { [Environment]::GetFolderPath('Desktop') }
if ($AllUsers -and -not ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
  throw 'Run PowerShell as Administrator to install shortcuts for all users.'
}
$wsh = New-Object -ComObject WScript.Shell
foreach ($folder in @($shortcutRoot,$desktopRoot)) {
  if (-not (Test-Path $folder)) { New-Item -ItemType Directory -Path $folder -Force | Out-Null }
  $shortcut = $wsh.CreateShortcut((Join-Path $folder "$appName.lnk"))
  $shortcut.TargetPath = $edge
  $shortcut.Arguments = "--app=$appUrl"
  $shortcut.Description = 'Installable, offline-capable Nepali learning app'
  $shortcut.IconLocation = "$edge,0"
  $shortcut.Save()
}
Write-Host "$appName shortcuts were installed." -ForegroundColor Green
Write-Host 'Open it once while online so the app can cache its learning resources for offline use.'
Write-Host 'For the full browser-managed PWA install, open the app in Edge and choose Apps > Install this site as an app.'
