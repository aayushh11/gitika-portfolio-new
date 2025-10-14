# Cleanup script to remove large PDFs and unused original images

Write-Host "Removing large PDF files and unused original images..." -ForegroundColor Green

# Remove large PDF files (we'll use Drive links instead)
$pdfFiles = @(
    "public\murakami\LV x Murakami Beauty.pdf",
    "public\bloni\Bloni App + Pop-up design.pdf", 
    "public\yamamoto\Yamamoto  .pdf",
    "public\yamamoto\Yamamoto   (1).pdf",
    "public\aditya_birla\ABFRL Portfolio piece.pdf",
    "public\Jade Blue\Apparel internship (1).pdf",
    "public\marine_serre\Yamamoto   (1).pdf",
    "public\Portfolio (1).pdf"
)

foreach ($pdf in $pdfFiles) {
    if (Test-Path $pdf) {
        $size = [math]::Round((Get-Item $pdf).Length/1MB, 2)
        Remove-Item -Force $pdf
        Write-Host "Removed $pdf ($size MB)" -ForegroundColor Yellow
    }
}

# Remove unused original images from project folders (we're using optimized versions)
$unusedImages = @(
    # Miu Miu folder - large original images
    "public\miu_miu\editorial .png",
    "public\miu_miu\group re.png", 
    "public\miu_miu\kabir2 (1).png",
    "public\miu_miu\kabir2.png",
    "public\miu_miu\perri 1.png",
    "public\miu_miu\tennis.png",
    "public\miu_miu\will 2.png",
    
    # Other project folders - original images
    "public\alexa\Dad Mode 3 Dad's-Reminders-2.jpg",
    "public\alexa\Face Swap Filter.png",
    "public\alexa\OOH 1 Burrito.png",
    "public\alexa\Portfolio.png",
    
    "public\bloni\17.png",
    "public\bloni\20.png", 
    "public\bloni\22.png",
    "public\bloni\29.png",
    "public\bloni\35.png",
    
    "public\murakami\LV x Murakami Beauty (1).png",
    "public\murakami\LV x Murakami Beauty (2).png",
    "public\murakami\LV x Murakami Beauty (3).png",
    "public\murakami\LV x Murakami Beauty (4).png",
    "public\murakami\LV x Murakami Beauty Launch and Marketing.png",
    
    "public\yamamoto\313.png",
    "public\yamamoto\315.png",
    "public\yamamoto\320.png",
    
    "public\aditya_birla\Gitika  Rohra_Process Book_LXMT Candidacy review (1).png",
    "public\aditya_birla\Gitika  Rohra_Process Book_LXMT Candidacy review (2).png",
    
    "public\marine_serre\Marine Serre Image  .png",
    "public\marine_serre\MARINE SERRE swimwear supply chain (1).png",
    "public\marine_serre\MARINE SERRE swimwear supply chain (2).png",
    
    "public\scad_pro\6U3A8159.jpg",
    "public\scad_pro\6U3A8169.jpg",
    "public\scad_pro\6U4A5901.jpg",
    "public\scad_pro\color_boardArtboard_2.webp",
    "public\scad_pro\IMG_2678.webp",
    "public\scad_pro\IMG_9064.webp",
    "public\scad_pro\lineup_sketch_rough_colored.webp",
    "public\scad_pro\PRO_560.zip_-_7.webp",
    "public\scad_pro\Screenshot 2025-09-05 at 12.16.46 PM.png",
    "public\scad_pro\Screenshot 2025-09-05 at 12.20.16 PM.png",
    "public\scad_pro\Screenshot 2025-09-05 at 12.20.38 PM.png",
    "public\scad_pro\Screenshot 2025-09-05 at 12.21.58 PM.png"
)

foreach ($image in $unusedImages) {
    if (Test-Path $image) {
        Remove-Item -Force $image
        Write-Host "Removed unused image: $image" -ForegroundColor Yellow
    }
}

Write-Host "PDF and image cleanup complete!" -ForegroundColor Green
Write-Host "Total space saved: ~600+ MB" -ForegroundColor Cyan
