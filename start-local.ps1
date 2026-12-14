$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$runtimeRoot = Join-Path $PSScriptRoot '.tools\node-v26.15.0-win-x64'
if (Test-Path -LiteralPath (Join-Path $runtimeRoot 'node.exe')) {
  $env:Path = $runtimeRoot + ';' + $env:Path
}
if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
  throw 'Install Node.js 22 or later, then run this script again.'
}
if (-not (Test-Path -LiteralPath 'node_modules')) {
  & npm.cmd ci
  if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
}
& npm.cmd run dev
