# Libère le port 8080 (frontend Vite)
$port = 8080
$processIds = @()

netstat -ano | Select-String ":$port\s" | ForEach-Object {
    if ($_ -match '\s+(\d+)\s*$') {
        $processIds += [int]$Matches[1]
    }
}

foreach ($processId in ($processIds | Select-Object -Unique)) {
    if ($processId -gt 0) {
        Write-Host "Arret du processus $processId (port $port)..."
        taskkill /PID $processId /F 2>$null | Out-Null
    }
}

Start-Sleep -Seconds 1
