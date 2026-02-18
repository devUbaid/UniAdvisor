# ⚡ Quick Start Guide - Get Sanity CMS Running in 10 Minutes

Follow these steps to get your Sanity CMS up and running quickly.

---

## 🚀 Step-by-Step Setup

### **1. Install Sanity Studio Dependencies** (2 minutes)

```bash
# Navigate to the separate Sanity Studio folder
cd ../uniadvisor-sanity-studio
npm install
```

### **2. Create Sanity Project** (3 minutes)

```bash
npx sanity login
npx sanity init
```

**When prompted:**
- Create new project? → **Yes**
- Project name → **UniAdvisor CMS**
- Dataset → **production**
- Output path → **Press Enter** (use current directory)

**Copy the Project ID shown!** (looks like: `abc12345`)

### **3. Update Configuration** (1 minute)

**File 1: `uniadvisor-sanity-studio/sanity.config.ts`**

Replace line 8:
```typescript
projectId: 'your-project-id-here',  // ← Replace with your actual ID
```

**File 2: `uniadvisor/.env`**

Replace:
```bash
VITE_SANITY_PROJECT_ID=your-project-id-here  # ← Replace with your actual ID
```

### **4. Start Sanity Studio** (1 minute)

```bash
# In uniadvisor-sanity-studio folder
npm run dev
```

Opens at: **http://localhost:3333** ✅

### **5. Add Your First Content** (3 minutes)

1. In Sanity Studio, click **"Site Settings"**
2. Fill in:
   - Site Name: **UniAdvisor**
   - Phone: **(555) 123-4567**
   - Email: **info@uniadvisor.com**
3. Click **"Publish"** (top right)

### **6. Start Your React Website**

```bash
# Open a new terminal
# Go to main uniadvisor folder
cd uniadvisor
npm run dev
```

Opens at: **http://localhost:8080** ✅

**Check the header and footer** - they should now show your Sanity content!

---

## ✅ You're Done!

Your Sanity CMS is now running.

### **Next Steps:**
1. 📖 Read [CONTENT_MIGRATION_GUIDE.md](./CONTENT_MIGRATION_GUIDE.md) - to migrate all content
2. 📚 Read [SANITY_SETUP_GUIDE.md](./SANITY_SETUP_GUIDE.md) - for full setup details
3. 🌐 Deploy to **admin.uniadvisor.us** (see setup guide)

---

## 🎯 Daily Workflow

**For Content Updates:**

1. Start Sanity Studio:
   ```bash
   cd ../uniadvisor-sanity-studio
   npm run dev
   ```

2. Open http://localhost:3333
3. Edit content
4. Click "Publish"
5. Refresh your website - changes appear instantly! ✨

---

## 🆘 Common Issues

**Problem**: "Project ID not found"
**Fix**: Make sure you updated BOTH files with your Project ID

**Problem**: Content not showing
**Fix**: Click "Publish" (not just save) in Sanity Studio

**Problem**: npm install fails
**Fix**: Make sure you're in the `uniadvisor-sanity-studio` folder (separate from uniadvisor)

---

**🎉 Happy Content Managing!**
