# Video Backup Script
Write-Host "🎬 Backing up video files..." -ForegroundColor Green

# Create backup directory if it doesn't exist
if (!(Test-Path "public/video-backups")) {
    New-Item -ItemType Directory -Path "public/video-backups" -Force
}

# Backup all video files
$videos = @(
    "public/alexa/Alexa_Help Dad_Campaign Video.mov",
    "public/bloni/Bloni App Demo.mp4", 
    "public/miu_miu/Export18_Final08_Blueish03 (2).mov",
    "public/miu_miu/Untitled design (10).mp4",
    "public/yamamoto/Yohji Yamamoto Hybrid Trailer.mp4"
)

foreach ($video in $videos) {
    if (Test-Path $video) {
        $fileName = Split-Path $video -Leaf
        Copy-Item $video "public/video-backups/$fileName" -Force
        $size = [math]::Round((Get-Item $video).Length / 1MB, 2)
        Write-Host "✅ Backed up: $fileName ($size MB)" -ForegroundColor Green
    } else {
        Write-Host "❌ Not found: $video" -ForegroundColor Red
    }
}

Write-Host "`n🎯 Ready for CloudConvert optimization!" -ForegroundColor Cyan
Write-Host "📁 Backup location: public/video-backups/" -ForegroundColor Yellow
Write-Host "📋 Next steps:" -ForegroundColor Yellow
Write-Host "   1. Go to https://cloudconvert.com/" -ForegroundColor White
Write-Host "   2. Upload videos one by one" -ForegroundColor White
Write-Host "   3. Use MP4 (H.264) format" -ForegroundColor White
Write-Host "   4. Target 80-90% size reduction" -ForegroundColor White
