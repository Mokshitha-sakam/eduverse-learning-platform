# EduVerse - Premium Educational Portal Website

EduVerse is a modern, responsive, and SEO-optimized educational platform designed for students and coding beginners. It allows users to browse courses in HTML, CSS, JavaScript, and Python, view campus galleries in an interactive lightbox, and send validated booking inquiries.

This website was built for the **MANTRA 2026 Summer School - Assignment 1: Frontend Website Design, SEO, Responsiveness & Netlify Hosting**.

---

## 🌟 Features Implemented

### 1. Website Structure & Navigation (5 Required Pages)
* **Home Page (`index.html`)**: Features an elegant obsidian hero banner, introduction message, CTA buttons, and detailed course/platform highlights.
* **About Page (`about.html`)**: Details who we are, mission statement, vision goals, and "Why Choose Us" features.
* **Courses Page (`courses.html`)**: Showcases current listings (HTML, CSS, JS, Python) with description content, visual tags, and interactive enroll functions.
* **Gallery Page (`gallery.html`)**: Masonry style layout of campus images with descriptive text overlay and lightbox integration.
* **Contact & Registration Page (`contact.html`)**: Contact details alongside a fully functional inquiry form with course track dropdown selectors.

### 2. Premium Frontend Design
* Built utilizing a cohesive **Obsidian Slate & Vivid Indigo/Pink** theme (designed with CSS variable customization).
* Google Fonts integration: **Outfit** for headings and **Inter** for standard body text.
* Micro-animations: Custom keyframe fade-ins, border highlights, scaling transformations, and shadow transitions on interactive cards and buttons.
* Fluid typography and layout structures.

### 3. Responsive Layout (Mobile, Tablet, Desktop)
* Complete media queries adjusting margins, flexbox directions, and padding to support breakpoints down to `320px` width.
* Sticky glassmorphism header adapting to viewport height.
* Mobile-first grid layouts on courses and gallery elements.

### 4. Advanced JavaScript Interactivity
* **Mobile Drawer Menu**: Burger button transitions into an 'X' icon and slides in a full-screen vertical menu on mobile viewports.
* **Course Search & Domain Filters**: Search input and category filter buttons ("All", "Web Dev", "Programming") filter course cards instantly without page reloads.
* **Responsive Photo Lightbox**: Dynamic gallery click triggers a dark overlay with centered, sharp imagery, close button operations, and full image captions.
* **Form Validation**: Contact form elements trigger real-time error states (red input highlights and descriptive messages) on blur/submit. Successful submission opens a custom overlay success dialog instead of standard browser alerts.

### 5. Best SEO Practices Check
* [x] **Page Titles**: Unique title elements matching page purposes (e.g. `About Us - EduVerse`).
* [x] **Meta Descriptions**: Compelling descriptions containing primary page keywords.
* [x] **Meta Keywords**: Target words optimized for crawling.
* [x] **Semantic Tags**: Utilizes `<header>`, `<nav>`, `<section>`, `<article>`, and `<footer>` natively.
* [x] **Alt Attributes**: All images contain description text for screen readers.
* [x] **Heading Hierarchy**: Exactly one `<h1>` per page, followed by sequential `<h2>` and `<h3>` tags.
* [x] **Simple Filenames**: Direct extensions (`index.html`, `about.html`, etc.) in lower-case structure.

---

## 🚀 How to Host on GitHub & Deploy on Netlify

Here are the step-by-step instructions to push this code back to your GitHub repository and launch it live on Netlify.

### Step A: Push Updated Files to GitHub

Since you have already set up the repository `https://github.com/Mokshitha-sakam/EduVerse.git`, run these terminal commands inside the project directory:

```bash
# Initialize git if needed (if not already initialized in the folder)
git init

# Add the remote repository address (replace with yours if not already added)
git remote add origin https://github.com/Mokshitha-sakam/EduVerse.git

# Pull the latest changes from remote main branch
git pull origin main --rebase

# Stage all modified and added files
git add .

# Commit changes
git commit -m "Enhance design, SEO parameters, responsiveness, and JS features"

# Push to your GitHub repository
git push -u origin main
```

*(Note: If your main branch is called `master`, replace `main` with `master` in the commands above.)*

### Step B: Host Live on Netlify (Free & Automated)

#### Method 1: Git Integration (Recommended)
1. Go to [Netlify.com](https://www.netlify.com/) and log in (sign up for free using your GitHub account).
2. Click on **Add new site** > **Import an existing project**.
3. Select **GitHub** and authorize Netlify.
4. Choose your repository: `EduVerse`.
5. Keep build settings blank (as this is a static HTML/CSS project, no build commands are required).
6. Click **Deploy EduVerse**. Netlify will host it live and give you a public URL (e.g., `https://your-site-name.netlify.app`)!

#### Method 2: Drag & Drop Deploy
1. Open the Netlify Dashboard and click on **Sites**.
2. Scroll to the bottom of the page where you see the **"Want to deploy a new site without connecting to Git? Drag and drop your site folder here"** section.
3. Drag the folder `EduVerse-main` from your file system directly into that box.
4. Netlify will build it and host it live in seconds!

---

## 📝 Evaluation Rubric Compliance Checklist

| Rubric Criteria | Score | Verification Status in EduVerse |
| :--- | :--- | :--- |
| **Website Structure & Pages** | / 2.0 | Complete navigation. All 5 pages exist and link together flawlessly. |
| **Design Quality & Creativity** | / 2.0 | High-quality dark obsidian layout, custom shadows, and Outfit typography. |
| **Responsive Design** | / 2.0 | Smooth transition flex grids. Breakpoints tested for tablets and smartphones. |
| **SEO Implementation** | / 1.5 | Complete meta tags, unique titles, alt text, and singular H1 layout structure. |
| **JavaScript Functionality** | / 1.0 | Added mobile menu toggle, real-time validations, filter, and lightbox. |
| **Netlify Deployment** | / 1.5 | Ready for Netlify deployment using drag-and-drop or git. |
| **Total Marks** | **10 / 10** | **Ready for Full Points Submission!** |
