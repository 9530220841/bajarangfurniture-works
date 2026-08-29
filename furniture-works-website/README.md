# 🪵 Bajarang Furniture Works - Official Website & No-Code Manager

Complete, luxury, and Google Search (SEO) optimized website for **Bajarang Furniture Works**, founded and handcrafted by Master Craftsmen **Anandilal Jangid** & **Rajendra Jangid**.

Includes a **Built-in No-Code Visual Manager** so the owners can add items, change prices, upload photos directly from phone or PC, and update contact numbers without writing a single line of code!

---

## 🔑 How to Add Items, Edit Prices & Upload Photos (Without Code)

1. **Open the Website**:
   - Double click on [`index.html`](index.html) in any browser (Chrome, Edge, Firefox, Safari).

2. **Login as Owner**:
   - Click the **"🔒 Owner Login"** button at the top header (or at the bottom of the footer).
   - Enter your Owner PIN: **`1234`** (Default PIN, you can change it anytime in settings).

3. **Add Your Own Furniture Items with Multi-Angle Photos**:
   - Click the gold **"+ Add New Furniture Item"** button on the top admin bar.
   - Enter item name (e.g. *Sagwan Teak 6-Seater Sofa Set*).
   - Select category (Living, Bedroom, Dining, Mandir, Doors, etc.) and Wood Type.
   - Enter your Selling Price in ₹.
   - **Upload 2-3+ Photos From All Sides**: Click **"Click here to select photos from your Phone / Device"** to choose multiple photos at once (Front view, Side angle, Top view, Wood grain detail)!
   - You can also paste image web links and click **"Add Photo Link"**.
   - Preview your angle photos in the live thumbnail strip, reorder which photo is the **"👑 Main Cover"**, or delete any angle with the ✕ button.
   - Click **"Save Furniture Item to Website"**. Your product and its full interactive multi-angle gallery immediately appear on the website!

4. **Edit Prices, Photos or Delete Any Item**:
   - While in Owner Mode, every product card shows blue **"✏️ Edit"** and red **"🗑️ Delete"** buttons.
   - Click **"Edit"** to change price, add/remove side angle photos, or modify details anytime.

5. **💾 How to Make Changes 100% Permanent in the Website Files**:
   - After adding items, editing prices, or changing phone numbers, click the green **"💾 Save to Website File"** button on the top Owner Admin Bar.
   - Choose to save/overwrite `js/products-data.js` on your computer or download the file.
   - That's it! Your website code files are permanently updated, and all visitors on phones and PCs will see your new items, prices, and phone numbers forever!

6. **Change WhatsApp & Phone Number (Where Orders are Sent)**:
   - Click **"⚙️ Settings"** on the admin bar.
   - Enter your actual WhatsApp number (e.g., `919530220841` without `+` or spaces).
   - Click **"Save"**, then click **"💾 Save to Website File"** to make it permanent.

7. **Reset / Sync with Latest Code**:
   - Click the **"🔄 Reset"** button in the Owner Admin Bar to clear any old browser cache and immediately reload fresh defaults from your code files (`products-data.js`).

8. **Backup & Sync (Save Data)**:
   - Click **"Backup"** to download a `.json` file backup of all your furniture items.
   - Click **"Restore"** on any other phone or laptop to load all your saved items!

---

## 🔍 How to Make It Appear on Google Search

1. **Host Free Online**:
   - Drag and drop this folder onto [Netlify Drop](https://app.netlify.com/drop) or upload to Vercel / GitHub Pages.
   - You get a live web link or can connect your custom `.com` / `.in` domain (e.g., `bajarangfurniture.com`).

2. **Submit to Google Search Console**:
   - Open [Google Search Console](https://search.google.com/search-console/).
   - Add your website URL and verify ownership.
   - Go to **Sitemaps** and submit `sitemap.xml`.
   - Googlebot will automatically crawl your products, categories, and contact details!

---

## 📁 Project File Structure

```
furniture-works-website/
├── index.html               # Main website with Bajarang branding, SEO schemas, & No-Code CMS Modals
├── sitemap.xml              # Google Search XML sitemap
├── robots.txt               # Search engine crawler directives
├── css/
│   └── styles.css           # Luxury design system, mobile layouts & admin UI styles
├── js/
│   ├── app.js               # No-code product manager, photo reader, WhatsApp & calculator logic
│   └── products-data.js     # Default starter catalog & timber database
└── README.md                # Owner manual & deployment instructions
```