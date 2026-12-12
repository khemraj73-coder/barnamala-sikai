# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
[CmdletBinding()]
param([switch]$AllUsers)
$appName = 'Barnamala Sikai'
$roots = if ($AllUsers) {
  @((Join-Path $env:ProgramData 'Microsoft\Windows\Start Menu\Programs'), [Environment]::GetFolderPath('CommonDesktopDirectory'))
} else {
  @([Environment]::GetFolderPath('Programs'), [Environment]::GetFolderPath('Desktop'))
}
foreach ($root in $roots) {
  $shortcut = Join-Path $root "$appName.lnk"
  if (Test-Path $shortcut) { Remove-Item $shortcut -Force }
}
Write-Host 'Barnamala Sikai shortcuts removed. Browser data and offline cache were not cleared.'
