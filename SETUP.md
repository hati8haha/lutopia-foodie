# Google Sheets Setup Guide for Lutopia Foodie

## Quick Setup Checklist

- [ ] Create Google Sheet with two tabs: "Places" and "Votes"
- [ ] Add restaurant data to "Places" sheet
- [ ] Publish both sheets as CSV
- [ ] Create Google Form linked to "Votes" sheet
- [ ] Update URLs in code
- [ ] Test the application

## Detailed Instructions

### 1. Create the Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet, name it "鳳林美食資料"

### 2. Set up "Places" Sheet

Create the first sheet with these column headers (Row 1):

| id | name | description | category | mapLink | isOwnerChoice | imageURL |

**Example data:**
```
restaurant-1 | 韭菜臭豆腐 | 鳳林必吃的在地美味 | 台式小吃 | https://maps.app.goo.gl/xxx | true | https://...
restaurant-2 | 明新冰果店 | 超過50年的老字號刨冰店 | 冰品甜點 | https://maps.app.goo.gl/yyy | true | 
restaurant-3 | 鳳林米粑流民宿餐廳 | 客家美食與在地食材 | 客家料理 | https://maps.app.goo.gl/zzz | false |
```

**Column Details:**
- `id`: Unique identifier (e.g., restaurant-1, restaurant-2...)
- `name`: Restaurant name in Chinese
- `description`: Brief description (1-2 sentences)
- `category`: Type of food (客家料理, 台式小吃, 冰品甜點, etc.)
- `mapLink`: Full Google Maps URL
- `isOwnerChoice`: Type exactly "true" for 許律's picks, "false" for others
- `imageURL`: Optional image URL (can leave blank)

### 3. Set up "Votes" Sheet

Create the second sheet (rename it to "Votes") with these headers:

| timestamp | restaurantName | voterName |

Leave rows empty - the Google Form will fill this.

### 4. Publish Sheets as CSV

**For "Places" sheet:**
1. Click on the "Places" tab
2. Go to **File → Share → Publish to web**
3. In "Link" section:
   - Select **"Places"** sheet (not "Entire Document")
   - Choose **CSV** format
4. Click "Publish"
5. Copy the URL (should look like: `https://docs.google.com/spreadsheets/d/XXXXX/export?format=csv&gid=0`)
6. Save this URL - you'll need it for `PLACES_SHEET_URL`

**Repeat for "Votes" sheet:**
1. Select the "Votes" tab
2. Same process as above
3. Save this URL for `VOTES_SHEET_URL`

### 5. Create Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Create a new form
3. Title: "鳳林美食投票"
4. Add questions:
   - **Question 1** (Multiple choice or Dropdown):
     - Title: "你最推薦鳳林哪間餐廳？"
     - Options: List all restaurant names from your Places sheet
     - Make it **Required**
   - **Question 2** (Short answer, optional):
     - Title: "你的名字（選填）"

5. Link to Sheets:
   - Click the "Responses" tab in your form
   - Click the Sheets icon to "Create Spreadsheet"
   - Choose "Select existing spreadsheet"
   - Select your "鳳林美食資料" spreadsheet
   - Choose the "Votes" sheet

6. **Important**: Map the form questions to sheet columns:
   - Question 1 answer → `restaurantName` column
   - Question 2 answer → `voterName` column
   - Timestamp is automatic → `timestamp` column

7. Get shortened URL:
   - Click "Send" button
   - Click the link icon
   - Check "Shorten URL"
   - Copy the short URL (forms.gle/XXXXX)
   - Save this for `GOOGLE_FORM_URL`

### 6. Update Code

Open these files and replace the placeholder URLs:

**File: `src/utils/api.ts`** (around line 5-6):
```typescript
const PLACES_SHEET_URL = 'YOUR_PLACES_CSV_URL_HERE';
const VOTES_SHEET_URL = 'YOUR_VOTES_CSV_URL_HERE';
```

**File: `src/components/PollSection.tsx`** (around line 5):
```typescript
const GOOGLE_FORM_URL = 'YOUR_GOOGLE_FORM_URL_HERE';
```

### 7. Test

1. Start dev server: `npm run dev`
2. Check if restaurants load
3. Click "參與投票" and submit a test vote
4. Verify vote appears in the "Votes" sheet
5. Refresh the page and check if vote count updated

## Troubleshooting

**Restaurants not loading?**
- Check if CSV URLs are correct
- Make sure sheets are published (not just shared)
- Try opening the CSV URL in browser - you should see raw CSV text

**Votes not counting?**
- Check form is linked to correct sheet
- Verify column names match exactly (case-sensitive)
- Restaurant names in votes must match names in Places sheet exactly

**Images not showing?**
- Use direct image URLs (not Google Drive preview links)
- Consider using free services like Imgur or Cloudinary
- Can leave imageURL blank for text-only cards

## Sample Data

Here's complete sample data to get started:

```csv
id,name,description,category,mapLink,isOwnerChoice,imageURL
restaurant-1,韭菜臭豆腐,鳳林必吃的在地美味，外酥內嫩的臭豆腐配上獨特韭菜醬,台式小吃,https://maps.app.goo.gl/example1,true,
restaurant-2,明新冰果店,超過50年的老字號，招牌花生冰磚和手工粉粿,冰品甜點,https://maps.app.goo.gl/example2,true,
restaurant-3,鳳林客家菜,傳統客家料理，必點客家小炒和薑絲大腸,客家料理,https://maps.app.goo.gl/example3,true,
restaurant-4,美好花生,返鄉青年打造的藝術空間，手工花生湯溫暖人心,甜品飲料,https://maps.app.goo.gl/example4,false,
restaurant-5,長橋米粉,在地60年老店，現炒米粉和滷味是招牌,麵食小吃,https://maps.app.goo.gl/example5,false,
```

Copy this into your Places sheet to get started!
