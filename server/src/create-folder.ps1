$folders = @(
  "config",
  "constant",
  "database",
  "middleware",
  "model",
  "modules/private/user",
  "modules/public/auth",
  "repository",
  "shared/error",
  "shared/utils",
  "socket"
)

# Resolve against the script's own folder so it works from any working directory.
foreach ($folder in $folders) {
  New-Item -ItemType Directory -Path (Join-Path $PSScriptRoot $folder) -Force | Out-Null
}

Write-Host "Folder structure created successfully!" -ForegroundColor Green
