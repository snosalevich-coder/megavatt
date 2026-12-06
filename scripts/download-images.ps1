
$ErrorActionPreference = "Stop"

$imagesFolder = Join-Path (Get-Location) "public\images"

if (!(Test-Path $imagesFolder)) {
    New-Item -ItemType Directory -Path $imagesFolder -Force | Out-Null
}

$images = @(
    @{
        Name = "drill-green.jpg"
        Url = "https://images.unsplash.com/photo-1622044939413-0b829c342434?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "cordless-drill.jpg"
        Url = "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "hand-tools.jpg"
        Url = "https://images.unsplash.com/photo-1615746363486-92cd8c5e0a90?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "repair-kit.jpg"
        Url = "https://images.unsplash.com/photo-1581147036324-c1c89c2c8a9b?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "table-tools.jpg"
        Url = "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "hammer.jpg"
        Url = "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "screwdriver-set.jpg"
        Url = "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "wrench-set.jpg"
        Url = "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "measuring-tools.jpg"
        Url = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    },
    @{
        Name = "angle-grinder.jpg"
        Url = "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&fm=jpg&q=85&w=1200"
    }
)

$client = New-Object System.Net.WebClient
$client.Headers.Add("User-Agent", "Mozilla/5.0 MegaVatt")

foreach ($photo in $images) {
    $filePath = Join-Path $imagesFolder $photo.Name

    Write-Host "Downloading $($photo.Name)..."

    try {
        $client.DownloadFile($photo.Url, $filePath)

        if ((Get-Item $filePath).Length -gt 1000) {
            Write-Host "OK: $($photo.Name)" -ForegroundColor Green
        }
        else {
            Write-Host "File is too small: $($photo.Name)" -ForegroundColor Red
        }
    }
    catch {
        Write-Host "Download error: $($photo.Name)" -ForegroundColor Red
        Write-Host $_.Exception.Message
    }

    Start-Sleep -Seconds 3
}

$client.Dispose()

Write-Host ""
Write-Host "Download finished!"
Write-Host "Images folder: public\images"
