# 🎬 CloudConvert Video Optimization Guide

## 🎯 Target: Reduce 500MB of videos to ~50-100MB (80-90% reduction)

## 📊 Priority Video Files (Process in Order)

### 1. **Export18_Final08_Blueish03 (2).mov** - 185MB
- **Location:** `public/ralph_lauren/Export18_Final08_Blueish03 (2).mov`
- **Target size:** 8-15MB
- **Format:** MP4 (H.264)

### 2. **Yohji Yamamoto Hybrid Trailer.mp4** - 157MB
- **Location:** `public/yamamoto/Yohji Yamamoto Hybrid Trailer.mp4`
- **Target size:** 6-12MB
- **Format:** MP4 (H.264)

### 3. **Bloni App Demo.mp4** - 90MB
- **Location:** `public/bloni/Bloni App Demo.mp4`
- **Target size:** 4-8MB
- **Format:** MP4 (H.264)

### 4. **Alexa_Help Dad_Campaign Video.mov** - 60MB
- **Location:** `public/alexa/Alexa_Help Dad_Campaign Video.mov`
- **Target size:** 3-6MB
- **Format:** MP4 (H.264)

### 5. **Untitled design (10).mp4** - 13MB
- **Location:** `public/miu_miu/Untitled design (10).mp4`
- **Target size:** 2-4MB
- **Format:** MP4 (H.264)

---

## 🚀 Step-by-Step CloudConvert Process

### Step 1: Access CloudConvert
1. Go to **https://cloudconvert.com/**
2. **Sign up** for free account (or use existing)
3. **Free tier:** 25 conversions per day

### Step 2: Upload Video
1. Click **"Select File"** or drag & drop
2. Choose the video file from your project
3. **Wait for upload** (may take a few minutes for large files)

### Step 3: Configure Output Settings
1. **Output format:** MP4
2. **Video codec:** H.264
3. **Audio codec:** AAC
4. **Quality settings:**
   - **Resolution:** 1920x1080 (or original if smaller)
   - **Bitrate:** 2-4 Mbps (for 1080p)
   - **Frame rate:** 30fps (or original)
   - **Audio bitrate:** 128 kbps

### Step 4: Advanced Compression Settings
1. **CRF (Constant Rate Factor):** 28-32
   - Lower = better quality, larger file
   - Higher = smaller file, lower quality
2. **Preset:** Medium or Fast
3. **Profile:** High
4. **Level:** 4.1

### Step 5: Start Conversion
1. Click **"Convert"**
2. **Wait for processing** (5-15 minutes per video)
3. **Download** optimized file

### Step 6: Replace Original
1. **Backup original** file (rename to `.backup`)
2. **Replace** with optimized version
3. **Test** in browser

---

## 🎯 Recommended Settings by Video Type

### Campaign Videos (Alexa, Miu Miu)
- **Resolution:** 1920x1080
- **Bitrate:** 3-4 Mbps
- **CRF:** 28-30
- **Target:** High quality, moderate compression

### Demo Videos (Bloni App)
- **Resolution:** 1280x720 or 1920x1080
- **Bitrate:** 2-3 Mbps
- **CRF:** 30-32
- **Target:** Good quality, good compression

### Trailer Videos (Yamamoto)
- **Resolution:** 1920x1080
- **Bitrate:** 4-5 Mbps
- **CRF:** 26-28
- **Target:** High quality, minimal compression

---

## 📈 Expected Results

### Before Optimization
- **Total video size:** ~500MB
- **Loading time:** 3-5 minutes
- **User experience:** Poor (long waits)

### After Optimization
- **Total video size:** ~50-100MB
- **Loading time:** 30-60 seconds
- **User experience:** Excellent (fast loading)

### Individual File Reductions
- **185MB → 8-15MB** (92-96% reduction)
- **157MB → 6-12MB** (92-96% reduction)
- **90MB → 4-8MB** (91-96% reduction)
- **60MB → 3-6MB** (90-95% reduction)
- **13MB → 2-4MB** (69-85% reduction)

---

## 🛠️ Alternative: Batch Processing

### If you have many videos:
1. **Upgrade to CloudConvert Pro** ($9/month)
2. **Batch upload** multiple files
3. **Apply same settings** to all
4. **Download all** at once

### Free Alternative: HandBrake
1. **Download HandBrake** (free desktop app)
2. **Batch process** all videos
3. **More control** over settings
4. **No upload time** required

---

## ✅ Quality Checklist

### Before Processing
- [ ] Backup original files
- [ ] Note original file sizes
- [ ] Test original videos in browser

### After Processing
- [ ] Check file sizes (should be 80-90% smaller)
- [ ] Test videos in browser
- [ ] Verify autoplay still works
- [ ] Check video quality is acceptable
- [ ] Update project.json with new paths

### Final Verification
- [ ] All videos load quickly
- [ ] No broken video links
- [ ] Portfolio loads in under 60 seconds
- [ ] Mobile performance is good

---

## 🚀 Quick Start Commands

### 1. Create backup directory
```bash
mkdir public/video-backups
```

### 2. Backup original videos
```bash
# Copy original videos to backup folder
cp "public/ralph_lauren/Export18_Final08_Blueish03 (2).mov" "public/video-backups/"
cp "public/yamamoto/Yohji Yamamoto Hybrid Trailer.mp4" "public/video-backups/"
cp "public/bloni/Bloni App Demo.mp4" "public/video-backups/"
cp "public/alexa/Alexa_Help Dad_Campaign Video.mov" "public/video-backups/"
cp "public/miu_miu/Untitled design (10).mp4" "public/video-backups/"
```

### 3. Process videos in CloudConvert
Follow the step-by-step process above for each video.

### 4. Update project configuration
Once optimized, update the video paths in `src/data/projects.json`.

---

## 💡 Pro Tips

1. **Start with largest files** for maximum impact
2. **Test one video first** to verify settings
3. **Keep original files** until you're satisfied
4. **Use consistent naming** for easy replacement
5. **Monitor file sizes** to ensure targets are met

Ready to start? Let's begin with the largest video file! 🚀
