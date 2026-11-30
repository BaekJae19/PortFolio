#requires -Version 5.1
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$repositoryRoot = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'large-files.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$buffer = New-Object byte[] (8MB)

foreach ($file in $manifest.files) {
    $destination = Join-Path $repositoryRoot $file.path
    if (Test-Path -LiteralPath $destination) {
        if ((Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash -ne $file.sha256) {
            throw "An existing file differs from the backup; it was not overwritten: $destination"
        }
        Write-Host "Already restored and verified: $($file.path)"
        continue
    }

    # Validate downloaded LFS objects before writing the original file.
    foreach ($part in $file.parts) {
        $partPath = Join-Path $repositoryRoot $part.path
        if (!(Test-Path -LiteralPath $partPath)) {
            throw "Missing part: $($part.path). Run git lfs pull first."
        }
        if ((Get-Item -LiteralPath $partPath).Length -ne $part.size -or
            (Get-FileHash -LiteralPath $partPath -Algorithm SHA256).Hash -ne $part.sha256) {
            throw "Invalid part: $($part.path). Run git lfs pull and check the download."
        }
    }

    $output = [System.IO.File]::Open($destination, [System.IO.FileMode]::CreateNew, [System.IO.FileAccess]::Write)
    try {
        foreach ($part in $file.parts) {
            $input = [System.IO.File]::OpenRead((Join-Path $repositoryRoot $part.path))
            try {
                while (($read = $input.Read($buffer, 0, $buffer.Length)) -gt 0) {
                    $output.Write($buffer, 0, $read)
                }
            } finally { $input.Dispose() }
        }
    } finally { $output.Dispose() }

    if ((Get-Item -LiteralPath $destination).Length -ne $file.size -or
        (Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash -ne $file.sha256) {
        throw "Restored file failed verification: $destination"
    }
    Write-Host "Restored and verified: $($file.path)"
}
