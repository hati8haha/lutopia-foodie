# Lutopia Foodie - 鳳林美食地圖

A warm and peaceful single-page application for 許律烏托邦 (Lutopia BnB) to showcase Fenglin's best food spots and gather community votes.

## 🌾 Features

- **Warm Design**: Earth tones, nature greens, and sunlight accents reflecting the "slow living" philosophy
- **Owner's Recommendations**: Curated list of 許律's favorite spots
- **Community Poll**: Vote for your favorite restaurant via Google Forms
- **Live Rankings**: Real-time display of top-voted places
- **Google Sheets Backend**: Easy data management without complex infrastructure

## 🚀 Getting Started

### Quick Start with Sample Data

**Want to see it working immediately?**

1. Import the ready-to-use CSV files from `sample-data/` folder:
   - `Places.csv` - 10 Fenglin restaurants with 許律's picks
   - `Votes.csv` - Sample voting data
2. Follow the **[Quick Import Guide](./sample-data/IMPORT-GUIDE.md)** for step-by-step instructions
3. Get your Google Sheets URLs and paste them into the code
4. Done! 🎉

### Prerequisites
- Node.js 18+ installed
- A Google account for creating Forms and Sheets

### Installation

```bash
npm install
```

### Setup Google Sheets Integration

#### Step 1: Create Google Sheet
1. Create a new Google Sheet
2. Create two sheets (tabs):
   - **Sheet 1: "Places"** with columns:
     - `id` - Unique identifier (e.g., "restaurant-1")
     - `name` - Restaurant name
     - `description` - Brief description
     - `category` - Food category (e.g., "客家料理")
     - `mapLink` - Google Maps URL
     - `isOwnerChoice` - "true" or "false"
     - `imageURL` - (Optional) Image URL
   
   - **Sheet 2: "Votes"** with columns:
     - `timestamp` - Auto-filled by Apps Script
     - `restaurantName` - Name of voted restaurant
     - `voterName` - Voter's name or "匿名"

**Quick Import:** Use the sample CSV files in `sample-data/` folder!

#### Step 2: Publish Sheets as CSV
1. For each sheet, go to **File → Share → Publish to web**
2. Choose the specific sheet and **CSV** format
3. Copy the publish URL

#### Step 3: Create Apps Script for Voting
Follow the detailed guide in **[google-apps-script/SETUP.md](./google-apps-script/SETUP.md)**:
1. Open Extensions → Apps Script in your spreadsheet
2. Copy the code from `google-apps-script/Code.gs`
3. Deploy as Web App with "Anyone" access
4. Copy the Apps Script URL

#### Step 4: Update Configuration
Edit these files with your URLs:

**`src/utils/api.ts`** (lines 5-6):
```typescript
const PLACES_SHEET_URL = 'YOUR_PLACES_CSV_URL';
const VOTES_SHEET_URL = 'YOUR_VOTES_CSV_URL';
```

**`src/utils/submitVote.ts`** (line 3):
```typescript
const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL';
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview  # Preview the build
```

## 🎨 Design Philosophy

The design embodies the Lutopia philosophy:
- **Warm Earth Tones**: Representing Fenglin's tobacco barns and rich soil
- **Nature Greens**: The lush environment of the slow city
- **Sunlight Accents**: Hope, resilience, and 許律's journey from darkness to light
- **Slow Interactions**: Gentle animations and thoughtful spacing

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.tsx            # Welcome section
│   ├── About.tsx           # Lutopia philosophy
│   ├── RestaurantCard.tsx  # Individual restaurant card
│   ├── RecommendationList.tsx  # Main list display
│   ├── PollSection.tsx     # Voting call-to-action
│   ├── PollResults.tsx     # Top rankings
│   └── Footer.tsx          # Contact & social links
├── utils/
│   └── api.ts              # Google Sheets integration
├── types.ts                # TypeScript interfaces
├── App.tsx                 # Main app component
└── index.css               # Tailwind + custom styles
```

## 📝 Adding Restaurants

Simply add rows to your Google Sheet "Places" tab:

| id | name | description | category | mapLink | isOwnerChoice | imageURL |
|----|------|-------------|----------|---------|---------------|----------|
| restaurant-1 | 阿嬤的菜包 | 傳統客家手工菜包 | 客家小吃 | https://maps.app.goo.gl/... | true | https://... |

Changes will appear on the website after a few minutes (Google's cache refresh).

## 🌐 Deployment

Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop the `dist/` folder
- **GitHub Pages**: Push to gh-pages branch

## 📱 Social Links

- Instagram: [@lutopia_settler](https://www.instagram.com/lutopia_settler/)
- Facebook: [lueweigo](https://www.facebook.com/lueweigo/)
- Linktree: [luehsu](https://linktr.ee/luehsu)

## 💚 Built with Love

Created for 許律烏托邦 - where every meal has a story and every moment matters.

---

*慢慢來，比較快*
