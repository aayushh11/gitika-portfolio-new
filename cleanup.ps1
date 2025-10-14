# Cleanup script to remove unnecessary large files before GitHub push

Write-Host "Cleaning up unnecessary files..." -ForegroundColor Green

# Remove video backup directories
if (Test-Path "public\video-backups") {
    Remove-Item -Recurse -Force "public\video-backups"
    Write-Host "Removed video-backups directory" -ForegroundColor Yellow
}

if (Test-Path "public\optimised_videos") {
    Remove-Item -Recurse -Force "public\optimised_videos"
    Write-Host "Removed optimised_videos directory" -ForegroundColor Yellow
}

# Remove original large video files that were replaced
$largeFiles = @(
    "public\alexa\Alexa_Help Dad_Campaign Video.mov",
    "public\miu_miu\Export18_Final08_Blueish03 (2).mov"
)

foreach ($file in $largeFiles) {
    if (Test-Path $file) {
        Remove-Item -Force $file
        Write-Host "Removed $file" -ForegroundColor Yellow
    }
}

# Remove unused homepage images (keep only the ones actually used)
$unusedImages = @(
    "public\35.png",
    "public\home 4.jpg",
    "public\Home page 2.1.jpg",
    "public\home page 2.2.jpg",
    "public\portfolio img car 1.jpg",
    "public\portfolio img car 2.jpg",
    "public\portfolio img car 3.jpg",
    "public\portfolio img car 4.jpg"
)

foreach ($image in $unusedImages) {
    if (Test-Path $image) {
        Remove-Item -Force $image
        Write-Host "Removed unused image: $image" -ForegroundColor Yellow
    }
}

Write-Host "Cleanup complete!" -ForegroundColor Green
Write-Host "Ready to commit and push to GitHub" -ForegroundColor Cyan
