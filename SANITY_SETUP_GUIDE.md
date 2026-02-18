# 🚀 Sanity CMS Setup Guide for UniAdvisor

This guide will help you set up Sanity CMS for your UniAdvisor website, allowing your content team to manage website content without touching code.

---

## 📋 What Has Been Done

✅ **Sanity Studio Created**: Admin panel structure with all content schemas
✅ **React Integration**: Sanity client configured in your React app
✅ **Component Updates**: Header and Footer now pull data from Sanity
✅ **Content Schemas**: All content types defined (Hero, Services, Testimonials, etc.)

---

## 🎯 Setup Steps

### **Step 1: Install Sanity Studio Dependencies**

```bash
# Navigate to the sanity-studio folder
cd sanity-studio

# Install dependencies
npm install
```

### **Step 2: Create Sanity Project**

You need to create a Sanity project to get your Project ID.

**Option A: Using Sanity CLI (Recommended)**

```bash
# Login to Sanity (opens browser)
npx sanity login

# Initialize the project
npx sanity init

# Follow the prompts:
# - Create new project? Yes
# - Project name: UniAdvisor CMS
# - Dataset: production
# - Output path: Use current directory
```

**Option B: Using Sanity Dashboard**

1. Go to [sanity.io](https://www.sanity.io/)
2. Sign up or login
3. Click "Create Project"
4. Project name: **UniAdvisor CMS**
5. Copy the **Project ID** (you'll need this!)

### **Step 3: Configure Project ID**

After creating the project, you'll get a **Project ID** (looks like: `abc12345`)

**Update these files with your Project ID:**

1. **`sanity-studio/sanity.config.ts`**
   ```typescript
   projectId: 'your-project-id-here', // Replace with actual ID
   ```

2. **`uniadvisor/.env`** (in the main React app folder)
   ```bash
   VITE_SANITY_PROJECT_ID=your-project-id-here
   ```

### **Step 4: Start Sanity Studio**

```bash
# Make sure you're in the sanity-studio folder
cd sanity-studio

# Start the development server
npm run dev
```

Studio will open at: **http://localhost:3333**

### **Step 5: Add Your First Content**

1. Open Sanity Studio at http://localhost:3333
2. You'll see these content types in the left sidebar:
   - **Site Settings** (Logo, Contact Info, Social Media)
   - **Hero Slides** (Homepage carousel)
   - **Services**
   - **Testimonials**
   - **Team Members**
   - **Company Values**
   - **FAQs**
   - **About Page**
   - **Contact Page**

3. Start with **Site Settings**:
   - Click "Site Settings"
   - Fill in your site name
   - Upload logo
   - Add contact information
   - Add social media links
   - Click **Publish**

4. Add **Hero Slides**:
   - Click "Hero Slides" → "Create"
   - Fill in all fields
   - Upload an image
   - Click **Publish**
   - Repeat for 2-3 slides

5. Continue adding content for all sections

### **Step 6: Test Your Website**

```bash
# In the main uniadvisor folder (not sanity-studio)
cd ..  # Go back to uniadvisor folder
npm run dev
```

Your website should now display content from Sanity!

---

## 🌐 Deploy Sanity Studio to Custom Domain

### **Deploy to Sanity Cloud**

```bash
# In sanity-studio folder
npm run deploy
```

This deploys to: `https://your-project.sanity.studio`

### **Set Up Custom Domain (admin.uniadvisor.us)**

1. **In Sanity Dashboard:**
   - Go to your project settings
   - Navigate to **"Studio"** section
   - Click **"Add custom domain"**
   - Enter: `admin.uniadvisor.us`

2. **In GoDaddy DNS Settings:**
   - Login to GoDaddy
   - Go to your domain DNS management
   - Add CNAME record:
     - **Type**: CNAME
     - **Name**: admin
     - **Points to**: `your-project.sanity.studio`
     - **TTL**: 600 (or default)

3. **Wait for DNS propagation** (can take a few hours)

4. **Access your admin panel at**: `https://admin.uniadvisor.us`

---

## 👥 Adding Content Team Members

1. Go to [Sanity Dashboard](https://www.sanity.io/manage)
2. Select your **UniAdvisor CMS** project
3. Go to **Settings** → **Members**
4. Click **"Invite members"**
5. Enter team member emails
6. Assign roles:
   - **Administrator**: Full access
   - **Editor**: Can edit content but not project settings

---

## 📝 Content Management Guide for Your Team

### **How to Update Website Content:**

1. **Go to**: https://admin.uniadvisor.us (or http://localhost:3333)
2. **Login** with your Sanity account
3. **Select content type** from left sidebar
4. **Edit** existing content or **Create new**
5. **Click Publish** to make changes live

### **Content Types Explained:**

| Content Type | Purpose | Where It Shows |
|-------------|---------|----------------|
| **Site Settings** | Logo, contact info, social links | Header, Footer |
| **Hero Slides** | Homepage carousel slides | Homepage top section |
| **Services** | Service offerings | Homepage & Services page |
| **Testimonials** | Student success stories | Homepage & Testimonials page |
| **Team Members** | Staff profiles | About page |
| **Company Values** | Core values | About page |
| **FAQs** | Common questions | FAQs page |
| **About Page** | Mission, stats | About page |
| **Contact Page** | Contact form text | Contact page |

### **Common Tasks:**

**Change Phone Number:**
1. Click "Site Settings"
2. Scroll to "Contact Information"
3. Update phone number
4. Click "Publish"

**Update Hero Slide:**
1. Click "Hero Slides"
2. Select the slide to edit
3. Change text/image
4. Click "Publish"

**Add New Service:**
1. Click "Services" → "+ Create"
2. Fill in all fields
3. Set order number (1, 2, 3...)
4. Click "Publish"

**Change Social Media Links:**
1. Click "Site Settings"
2. Scroll to "Social Media Links"
3. Update URLs
4. Click "Publish"

---

## 🔧 Development Workflow

### **Local Development:**

**Terminal 1 - Sanity Studio:**
```bash
cd sanity-studio
npm run dev
```
Studio runs at: http://localhost:3333

**Terminal 2 - React Website:**
```bash
cd uniadvisor  # main folder
npm run dev
```
Website runs at: http://localhost:8080

### **Making Content Changes:**
1. Edit content in Sanity Studio
2. Click "Publish"
3. Refresh your React website
4. Changes appear immediately! ✨

---

## 🚨 Troubleshooting

### **Problem: "Project ID not found"**
**Solution:** Make sure you updated the Project ID in:
- `sanity-studio/sanity.config.ts`
- `uniadvisor/.env`

### **Problem: Content not showing**
**Solution:**
1. Check if content is **Published** in Sanity Studio (not just saved as draft)
2. Check browser console for errors
3. Verify Project ID is correct

### **Problem: Images not loading**
**Solution:**
1. Make sure images are uploaded in Sanity Studio
2. Check that `urlFor()` function is being used in components
3. Verify Sanity CDN is accessible

### **Problem: Can't access admin.uniadvisor.us**
**Solution:**
1. Check DNS settings in GoDaddy
2. Wait for DNS propagation (up to 24 hours)
3. Try accessing `https://your-project.sanity.studio` directly first

---

## 📚 Next Steps

1. ✅ Complete the setup steps above
2. ✅ Add all your existing content to Sanity
3. ✅ Update remaining React components (Services, Testimonials pages)
4. ✅ Train your content team
5. ✅ Deploy Sanity Studio to custom domain
6. ✅ Enjoy easy content management! 🎉

---

## 🆘 Need Help?

- **Sanity Documentation**: https://www.sanity.io/docs
- **Sanity Community**: https://slack.sanity.io/
- **Project Issues**: Contact your developer

---

## 🔐 Important Notes

- **Never share** your Sanity Project ID publicly (though it's not a secret)
- **Never commit** `.env` files with credentials to public repositories
- **Keep backups** of your content (Sanity has built-in version history)
- **Free tier limits**: 3 users, 100GB bandwidth (enough for most sites)

---

**🎉 Congratulations! Your UniAdvisor website now has a professional CMS!**
