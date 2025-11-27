# Google Apps Script Setup for Embedded Polling

## What This Does

Instead of using an external Google Form, this setup allows users to vote **directly on your website**. Votes are submitted to a simple Google Apps Script that writes data to your "Votes" sheet.

## Setup Steps

### Step 1: Open Your Google Sheet

1. Go to your "鳳林美食資料" spreadsheet
2. Make sure you have a "Votes" sheet with these columns:
   ```
   | timestamp | restaurantName | voterName |
   ```

### Step 2: Create Apps Script

1. In your spreadsheet, click **Extensions → Apps Script**
2. Delete any existing code in the editor
3. Copy the entire content from `google-apps-script/Code.gs`
4. Paste it into the Apps Script editor
5. Click the **Save** button (💾 icon)
6. Name your project: "Lutopia Poll API"

### Step 3: Deploy as Web App

1. Click **Deploy → New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Configure settings:
   - **Description**: "Poll submission endpoint"
   - **Execute as**: **Me** (your email)
   - **Who has access**: **Anyone** ⚠️ Important!
5. Click **Deploy**
6. **Authorize** the script:
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to Lutopia Poll API (unsafe)"
   - Click "Allow"
7. **Copy the Web app URL** - it will look like:
   ```
   https://script.google.com/macros/s/XXXXX/exec
   ```

### Step 4: Update Your Code

1. Open `src/utils/submitVote.ts`
2. Replace line 3:
   ```typescript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';
   ```
   With:
   ```typescript
   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/XXXXX/exec';
   ```
   (Paste your actual URL from Step 3)

### Step 5: Test!

1. Open http://localhost:5173
2. Scroll to the poll section
3. Select a restaurant
4. Optionally enter your name
5. Click "送出投票"
6. Check your Google Sheet "Votes" tab - you should see a new row!

## How It Works

```
Website Form → POST vote data → Apps Script → Write to Sheets → Success!
     ↓                                                ↓
User sees success message                    Vote count updates
```

**Flow:**
1. User selects restaurant and clicks submit
2. Frontend sends POST request to Apps Script URL
3. Apps Script receives data and appends to "Votes" sheet
4. User sees success message
5. Poll results update automatically (when page refreshes)

## Security Notes

- ✅ **No API keys in your code** - Apps Script URL is meant to be public
- ✅ **Rate limiting** - Google automatically rate-limits Apps Script
- ✅ **Anonymous voting** - No personal data collected unless user provides name

## Troubleshooting

### "投票失敗" (Vote Failed)

**Check:**
1. Apps Script URL is correct in `submitVote.ts`
2. Apps Script is deployed with "Anyone" access
3. "Votes" sheet exists and has correct columns
4. Check browser console for errors

### Votes not appearing in Sheet

**Check:**
1. Script is executing as **you** (not the user)
2. Correct sheet name: "Votes" (case-sensitive)
3. Try re-deploying the Apps Script

### Testing the Apps Script

Visit your Apps Script URL in a browser:
```
https://script.google.com/macros/s/XXXXX/exec
```

You should see: **"Poll API is working!"**

## Advanced: Auto-Refresh Results

Want poll results to update without refreshing the page?

Add this to `src/components/PollResults.tsx`:

```typescript
// Auto-refresh every 30 seconds
useEffect(() => {
  const interval = setInterval(() => {
    loadData();
  }, 30000);
  
  return () => clearInterval(interval);
}, []);
```

---

## Quick Reference

**Files to Update:**
- `src/utils/submitVote.ts` (line 3) - Add your Apps Script URL

**Apps Script Location:**
- Extensions → Apps Script in your Google Sheet
- Deploy → Manage deployments (to update later)

**Apps Script URL Format:**
```
https://script.google.com/macros/s/[SCRIPT_ID]/exec
```

That's it! Your embedded poll is ready! 🎉
