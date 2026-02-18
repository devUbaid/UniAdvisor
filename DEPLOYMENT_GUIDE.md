# 🚀 Deployment Guide - GoDaddy & Sanity

This guide shows you **exactly** how to deploy your UniAdvisor website.

---

## 📁 Project Structure (After Separation)

```
Latest-Projects/
│
├── uniadvisor/                      # 🌐 React Website (Frontend)
│   ├── dist/                        # ← Built files (upload to GoDaddy)
│   ├── src/                         # Source code
│   ├── package.json
│   └── .env                         # Sanity Project ID
│
└── uniadvisor-sanity-studio/        # 🎨 CMS Admin Panel
    ├── schemas/
    ├── package.json
    └── sanity.config.ts             # Sanity Project ID
```

---

## 🌐 Deployment Overview

| Component | Deploy To | How |
|-----------|-----------|-----|
| **React Website** | **GoDaddy** → uniadvisor.us | Build & FTP upload |
| **Sanity Studio** | **Sanity Cloud** → admin.uniadvisor.us | `sanity deploy` |
| **Content** | **Sanity Cloud** (automatic) | Managed automatically |

---

## 📦 Part 1: Deploy React Website to GoDaddy

### **Step 1: Build Your React App**

```bash
# Navigate to React app
cd uniadvisor

# Build for production
npm run build
```

This creates a `dist` folder with optimized files.

### **Step 2: Upload to GoDaddy**

#### **Option A: Using cPanel File Manager (Easiest)**

1. **Login to GoDaddy cPanel**
   - Go to: https://www.godaddy.com
   - Login → My Products → Web Hosting → Manage → cPanel

2. **Open File Manager**
   - In cPanel, find "File Manager"
   - Click to open

3. **Navigate to public_html**
   - Find the folder where your site should be
   - Usually: `public_html/` or `public_html/uniadvisor/`

4. **Upload Files**
   - Click "Upload" button
   - Select ALL files from your `dist` folder
   - **OR** zip the dist folder contents first, upload zip, then extract

5. **What to Upload:**
   ```
   ✅ Upload from: uniadvisor/dist/

   Files to upload:
   ✅ index.html
   ✅ assets/ folder
   ✅ uniadvisor/ folder (if exists)
   ✅ All other files in dist/

   ❌ DO NOT upload:
   ❌ src/ folder
   ❌ node_modules/
   ❌ package.json
   ❌ Sanity Studio
   ```

#### **Option B: Using FTP (FileZilla)**

1. **Download FileZilla**
   - Get from: https://filezilla-project.org/

2. **Get FTP Credentials from GoDaddy**
   - In cPanel → "FTP Accounts"
   - Or use your main cPanel credentials

3. **Connect via FileZilla**
   - Host: `ftp.yourdomain.com` or your server IP
   - Username: Your FTP username
   - Password: Your FTP password
   - Port: 21

4. **Upload**
   - Left side: Navigate to `uniadvisor/dist/`
   - Right side: Navigate to `public_html/`
   - Drag all files from dist to public_html

### **Step 3: Verify Deployment**

1. Visit: http://uniadvisor.us
2. Check that website loads correctly
3. Test navigation (all pages work)

---

## 🎨 Part 2: Deploy Sanity Studio

### **Step 1: Deploy to Sanity Cloud**

```bash
# Navigate to Sanity Studio
cd ../uniadvisor-sanity-studio

# Login (if not already)
npx sanity login

# Deploy
npm run deploy
```

This will deploy to: `https://your-project.sanity.studio`

### **Step 2: Set Up Custom Domain (admin.uniadvisor.us)**

#### **A. In Sanity Dashboard:**

1. Go to: https://www.sanity.io/manage
2. Select your project: **UniAdvisor CMS**
3. Go to: **Settings** → **Studio**
4. Click: **Add custom domain**
5. Enter: `admin.uniadvisor.us`
6. Copy the CNAME target shown (looks like: `your-project.sanity.studio`)

#### **B. In GoDaddy DNS:**

1. **Login to GoDaddy**
2. **Go to DNS Management**
   - My Products → Domains → uniadvisor.us → DNS

3. **Add CNAME Record:**
   - Type: `CNAME`
   - Name: `admin`
   - Value: `your-project.sanity.studio` (from Sanity)
   - TTL: `600` (or default)
   - Click "Save"

4. **Wait for DNS Propagation** (15 mins - 24 hours)

5. **Verify:**
   - Visit: https://admin.uniadvisor.us
   - Should load your Sanity Studio!

---

## 🔄 Regular Workflow After Initial Setup

### **When You Update Website UI/Design:**

```bash
# 1. Make changes to React code
cd uniadvisor

# 2. Test locally
npm run dev

# 3. Build for production
npm run build

# 4. Upload "dist" folder to GoDaddy
# (via cPanel or FTP as shown above)
```

**Time: ~5-10 minutes**

### **When Content Team Updates Content:**

```bash
# Content team simply:
1. Goes to: https://admin.uniadvisor.us
2. Login
3. Edit content
4. Click "Publish"

# Changes appear on website INSTANTLY!
# NO code changes needed
# NO GoDaddy upload needed
```

**Time: ~1-2 minutes**

### **When You Add New Sanity Schemas:**

```bash
# 1. Update schemas
cd uniadvisor-sanity-studio

# 2. Deploy studio
npm run deploy

# 3. Update React components if needed
cd ../uniadvisor
# Make changes

# 4. Build and upload
npm run build
# Upload dist to GoDaddy
```

---

## ✅ Deployment Checklist

### **Initial Setup:**
- [ ] React app built (`npm run build`)
- [ ] Dist folder uploaded to GoDaddy
- [ ] Website accessible at uniadvisor.us
- [ ] Sanity Studio deployed (`sanity deploy`)
- [ ] Custom domain configured in Sanity
- [ ] CNAME added in GoDaddy DNS
- [ ] Admin panel accessible at admin.uniadvisor.us
- [ ] Content team invited to Sanity
- [ ] Test: Content changes reflect on website

### **Every UI Update:**
- [ ] Build React app
- [ ] Upload dist folder to GoDaddy
- [ ] Test website

### **Every Content Update:**
- [ ] Login to admin.uniadvisor.us
- [ ] Edit content
- [ ] Publish
- [ ] Verify on website

---

## 🚨 Troubleshooting

### **Problem: Website shows old version**
**Solution:**
- Clear GoDaddy cache (if any)
- Clear browser cache (Ctrl + Shift + R)
- Ensure all dist files were uploaded

### **Problem: admin.uniadvisor.us not working**
**Solution:**
- Check DNS propagation: https://dnschecker.org
- Verify CNAME record in GoDaddy
- Wait up to 24 hours for DNS

### **Problem: Content changes not showing**
**Solution:**
- Ensure you clicked "Publish" (not just save)
- Check browser console for errors
- Verify Sanity Project ID matches in .env

### **Problem: Images not loading**
**Solution:**
- Check Sanity CDN is accessible
- Verify images are uploaded in Sanity Studio
- Check browser network tab

---

## 📝 Quick Reference

### **File Locations:**

```
GoDaddy (FTP):
  public_html/              ← Upload dist folder contents here

Sanity Cloud:
  https://admin.uniadvisor.us  ← Studio deployed here

Local Development:
  uniadvisor/               ← React app
  uniadvisor-sanity-studio/ ← CMS admin
```

### **Common Commands:**

```bash
# Build React app
cd uniadvisor && npm run build

# Deploy Sanity Studio
cd uniadvisor-sanity-studio && npm run deploy

# Local development
cd uniadvisor && npm run dev
cd uniadvisor-sanity-studio && npm run dev
```

---

## 🎉 You're All Set!

Your deployment workflow is now:
1. **UI Changes** → Build → Upload to GoDaddy
2. **Content Changes** → Edit in admin.uniadvisor.us → Publish

**Simple, clean, and maintainable!** ✨
