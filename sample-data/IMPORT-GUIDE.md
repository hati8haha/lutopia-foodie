# 📊 資料匯入流程 - Quick Import Guide

![Import Workflow](file:///Users/haoting/.gemini/antigravity/brain/507dc67b-986a-4faa-8432-2d1916539218/csv_import_guide_1763564302304.png)

---


## Step 1: Import CSV Files to Google Sheets

### Import Places.csv
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: "鳳林美食資料"
4. In the first sheet, click **File → Import**
5. Click **Upload** tab
6. Drag and drop `Places.csv` or click **Browse** to select it
7. Import settings:
   - Import location: **Replace current sheet**
   - Separator type: **Comma**
   - Click **Import data**
8. Rename this sheet to "Places" (double-click the tab name)

### Import Votes.csv
1. In the same spreadsheet, click the **+** button to add a new sheet
2. Rename it to "Votes"
3. Click **File → Import**
4. Upload `Votes.csv`
5. Import settings:
   - Import location: **Replace current sheet**
   - Separator type: **Comma**
   - Click **Import data**

## Step 2: Publish Sheets as CSV

### Publish "Places" Sheet
1. Click on the **Places** tab to select it
2. Go to **File → Share → Publish to web**
3. First dropdown: Select **"Places"** (NOT "Entire Document")
4. Second dropdown: Select **Comma-separated values (.csv)**
5. Click **Publish**
6. Copy the URL (it will look like: `https://docs.google.com/spreadsheets/d/XXXXX/export?format=csv&gid=0`)
7. Save this as your `PLACES_SHEET_URL`

### Publish "Votes" Sheet
1. Click on the **Votes** tab
2. Go to **File → Share → Publish to web**
3. First dropdown: Select **"Votes"**
4. Second dropdown: Select **Comma-separated values (.csv)**
5. Click **Publish**
6. Copy the URL
7. Save this as your `VOTES_SHEET_URL`

## Step 3: Create Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Create a new form
3. Title: **鳳林美食投票**
4. Add a **Multiple choice** question:
   - Question: "你最推薦鳳林哪間餐廳？"
   - Options (type each restaurant name from your Places sheet):
     - 韭菜臭豆腐
     - 明新冰果店
     - 滿妹豬腳
     - 美好花生
     - 長橋米粉
     - 鳳林客家菜包
     - 阿嬤的粄條
     - 鳳梨冰
     - 林田山咖啡
     - 校長夢工廠旁小吃
   - Make it **Required**
5. Add a **Short answer** question (optional):
   - Question: "你的名字（選填）"

### Link Form to Sheets
1. In your form, click the **Responses** tab
2. Click the green Sheets icon
3. Choose **"Select existing spreadsheet"**
4. Select your "鳳林美食資料" spreadsheet
5. Choose the **"Votes"** sheet
6. Click **Select**
7. **Important**: Go back to edit your form
8. Click the three dots ⋮ → **Edit questions**
9. For the restaurant question, note its column should map to "restaurantName"
10. For the name question, it should map to "voterName"

### Get Form URL
1. Click **Send** button in top right
2. Click the link icon 🔗
3. Check **Shorten URL**
4. Copy the short URL (forms.gle/XXXXX)
5. Save this as your `GOOGLE_FORM_URL`

## Step 4: Update Code

### Update `src/utils/api.ts` (Lines 5-6):
```typescript
const PLACES_SHEET_URL = 'PASTE_YOUR_PLACES_URL_HERE';
const VOTES_SHEET_URL = 'PASTE_YOUR_VOTES_URL_HERE';
```

### Update `src/components/PollSection.tsx` (Line 5):
```typescript
const GOOGLE_FORM_URL = 'PASTE_YOUR_FORM_URL_HERE';
```

## Step 5: Test!

1. Make sure dev server is running: `npm run dev`
2. Open http://localhost:5173
3. You should see the 10 restaurants
4. Try voting through the form
5. Refresh the page and check if vote count increased

## Customizing Data

### Add More Restaurants
1. Open your Google Sheet "Places" tab
2. Add new rows with the same column format:
   - `id`: restaurant-11, restaurant-12, etc.
   - `name`: Restaurant name in Chinese
   - `description`: Brief description
   - `category`: One of: 客家料理, 台式小吃, 冰品甜點, 咖啡輕食, 麵食小吃
   - `mapLink`: Actual Google Maps URL
   - `isOwnerChoice`: Type "true" for 許律's picks, "false" for others
   - `imageURL`: Leave blank or add image URL
2. Update your Google Form to include the new restaurant names

### Change 許律's Picks
- Change the `isOwnerChoice` column from "false" to "true" for restaurants you want to feature

### Add Images (Optional)
1. Upload images to free hosting (Imgur, Cloudinary, etc.)
2. Copy the direct image URL
3. Paste into the `imageURL` column

---

## Quick Reference

**File Locations:**
- Places CSV: `sample-data/Places.csv`
- Votes CSV: `sample-data/Votes.csv`
- Code to update: 
  - `src/utils/api.ts` (lines 5-6)
  - `src/components/PollSection.tsx` (line 5)

**Your URLs (fill in after setup):**
- PLACES_SHEET_URL: ________________________________
- VOTES_SHEET_URL: ________________________________
- GOOGLE_FORM_URL: ________________________________

Happy importing! 🌾
