$ErrorActionPreference = 'Stop'
$port = 5250
if ($env:MYORA_PORT) { $port = [int]$env:MYORA_PORT }
$node = (Get-Command node -ErrorAction SilentlyContinue).Source
if (-not $node) {
  Add-Type -AssemblyName PresentationFramework
  [System.Windows.MessageBox]::Show('Node.js is needed to run Myora. Install it from nodejs.org, then try again.', 'Myora') | Out-Null
  exit 1
}
$busy = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $busy) {
  Start-Process -FilePath $node -ArgumentList "`"$PSScriptRoot\serve.js`" $port" -WindowStyle Hidden
  Start-Sleep -Milliseconds 700
}
Start-Process "http://localhost:$port"
