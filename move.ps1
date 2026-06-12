$ErrorActionPreference = "Stop"

$dirs = @(
    "src\features\auth",
    "src\features\kanban\components",
    "src\features\leads\components",
    "src\features\contacts\components",
    "src\features\dashboard",
    "src\components\layout",
    "src\components\ui",
    "src\lib\supabase"
)
foreach ($dir in $dirs) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir | Out-Null
    }
}

if (Test-Path "src\backend\actions\auth.ts") { Move-Item -Path "src\backend\actions\auth.ts" -Destination "src\features\auth\actions.ts" }

if (Test-Path "src\frontend\components\kanban\*") { Move-Item -Path "src\frontend\components\kanban\*" -Destination "src\features\kanban\components\" }
if (Test-Path "src\backend\actions\kanban.ts") { Move-Item -Path "src\backend\actions\kanban.ts" -Destination "src\features\kanban\actions.ts" }
if (Test-Path "src\backend\data\kanban.ts") { Move-Item -Path "src\backend\data\kanban.ts" -Destination "src\features\kanban\data.ts" }

if (Test-Path "src\frontend\components\lead\*") { Move-Item -Path "src\frontend\components\lead\*" -Destination "src\features\leads\components\" }
if (Test-Path "src\backend\actions\lead.ts") { Move-Item -Path "src\backend\actions\lead.ts" -Destination "src\features\leads\actions.ts" }
if (Test-Path "src\backend\actions\cross-sell.ts") { Move-Item -Path "src\backend\actions\cross-sell.ts" -Destination "src\features\leads\cross-sell.ts" }

if (Test-Path "src\frontend\components\contacts\*") { Move-Item -Path "src\frontend\components\contacts\*" -Destination "src\features\contacts\components\" }
if (Test-Path "src\backend\data\contacts.ts") { Move-Item -Path "src\backend\data\contacts.ts" -Destination "src\features\contacts\data.ts" }

if (Test-Path "src\backend\data\dashboard.ts") { Move-Item -Path "src\backend\data\dashboard.ts" -Destination "src\features\dashboard\data.ts" }

if (Test-Path "src\frontend\components\layout\*") { Move-Item -Path "src\frontend\components\layout\*" -Destination "src\components\layout\" }
if (Test-Path "src\frontend\components\ui\*") { Move-Item -Path "src\frontend\components\ui\*" -Destination "src\components\ui\" }

if (Test-Path "src\backend\utils.ts") { Move-Item -Path "src\backend\utils.ts" -Destination "src\lib\utils.ts" }
if (Test-Path "src\backend\supabase\*") { Move-Item -Path "src\backend\supabase\*" -Destination "src\lib\supabase\" }

if (Test-Path "src\frontend") { Remove-Item -Path "src\frontend" -Recurse -Force }
if (Test-Path "src\backend") { Remove-Item -Path "src\backend" -Recurse -Force }

echo "Done"
