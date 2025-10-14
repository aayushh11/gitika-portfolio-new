import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const config = {
  inputDir: 'public',
  outputDir: 'public/optimized/images',
  formats: ['webp', 'jpg'],
  sizes: {
    thumbnail: { width: 300, height: 200 },
    medium: { width: 800, height: 600 },
    large: { width: 1200, height: 800 }
  },
  quality: {
    webp: 80,
    jpg: 85
  }
};

// Supported image extensions
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif'];

// Get all image files recursively
function getAllImageFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !file.startsWith('optimized')) {
      getAllImageFiles(filePath, fileList);
    } else if (stat.isFile()) {
      const ext = path.extname(file).toLowerCase();
      if (imageExtensions.includes(ext)) {
        fileList.push(filePath);
      }
    }
  });
  
  return fileList;
}

// Optimize a single image
async function optimizeImage(inputPath, outputDir) {
  const fileName = path.basename(inputPath, path.extname(inputPath));
  const results = [];
  
  try {
    // Get original file size
    const originalStats = fs.statSync(inputPath);
    const originalSize = originalStats.size;
    
    console.log(`\n🖼️  Processing: ${fileName}`);
    console.log(`   Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
    
    // Create different sizes and formats
    for (const [sizeName, dimensions] of Object.entries(config.sizes)) {
      for (const format of config.formats) {
        const outputFileName = `${fileName}_${sizeName}.${format}`;
        const outputPath = path.join(outputDir, format, outputFileName);
        
        // Ensure output directory exists
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        
        let sharpInstance = sharp(inputPath)
          .resize(dimensions.width, dimensions.height, {
            fit: 'inside',
            withoutEnlargement: true
          });
        
        if (format === 'webp') {
          sharpInstance = sharpInstance.webp({ quality: config.quality.webp });
        } else if (format === 'jpg') {
          sharpInstance = sharpInstance.jpeg({ quality: config.quality.jpg });
        }
        
        await sharpInstance.toFile(outputPath);
        
        const outputStats = fs.statSync(outputPath);
        const outputSize = outputStats.size;
        const compressionRatio = ((originalSize - outputSize) / originalSize * 100).toFixed(1);
        
        results.push({
          size: sizeName,
          format: format,
          originalSize: originalSize,
          outputSize: outputSize,
          compressionRatio: compressionRatio,
          path: outputPath
        });
        
        console.log(`   ✅ ${sizeName}_${format}: ${(outputSize / 1024).toFixed(1)} KB (${compressionRatio}% reduction)`);
      }
    }
    
    return results;
    
  } catch (error) {
    console.error(`❌ Error processing ${fileName}:`, error.message);
    return [];
  }
}

// Main optimization function
async function optimizeAllImages() {
  console.log('🚀 Starting image optimization...\n');
  
  // Get all image files
  const imageFiles = getAllImageFiles(config.inputDir);
  console.log(`📁 Found ${imageFiles.length} image files to optimize\n`);
  
  let totalOriginalSize = 0;
  let totalOptimizedSize = 0;
  const allResults = [];
  
  // Process each image
  for (const imagePath of imageFiles) {
    const results = await optimizeImage(imagePath, config.outputDir);
    allResults.push(...results);
    
    if (results.length > 0) {
      totalOriginalSize += results[0].originalSize;
      totalOptimizedSize += results.reduce((sum, r) => sum + r.outputSize, 0);
    }
  }
  
  // Summary
  console.log('\n📊 OPTIMIZATION SUMMARY');
  console.log('='.repeat(50));
  console.log(`📁 Files processed: ${imageFiles.length}`);
  console.log(`🖼️  Images generated: ${allResults.length}`);
  console.log(`📦 Original total size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`📦 Optimized total size: ${(totalOptimizedSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`💾 Total space saved: ${((totalOriginalSize - totalOptimizedSize) / 1024 / 1024).toFixed(2)} MB`);
  console.log(`📈 Average compression: ${(((totalOriginalSize - totalOptimizedSize) / totalOriginalSize) * 100).toFixed(1)}%`);
  
  // Save results to JSON for reference
  const summary = {
    timestamp: new Date().toISOString(),
    filesProcessed: imageFiles.length,
    imagesGenerated: allResults.length,
    originalTotalSize: totalOriginalSize,
    optimizedTotalSize: totalOptimizedSize,
    spaceSaved: totalOriginalSize - totalOptimizedSize,
    compressionRatio: ((totalOriginalSize - totalOptimizedSize) / totalOriginalSize) * 100,
    results: allResults
  };
  
  fs.writeFileSync('optimization-results.json', JSON.stringify(summary, null, 2));
  console.log('\n💾 Results saved to optimization-results.json');
  
  console.log('\n✅ Image optimization complete!');
}

// Run optimization
optimizeAllImages().catch(console.error);

export { optimizeAllImages, optimizeImage };
