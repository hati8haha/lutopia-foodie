# 🗳️ Vote Submission Setup Guide

This guide will help you connect your "鳳林食光" (Lighting Up Fenglin) map to Google Sheets for real-time vote submission.

## ⚡ Quick Start (3 Steps)

### Step 1: Deploy Google Apps Script

1. **Open your Google Sheet**: [Your sheet](https://docs.google.com/spreadsheets/d/19J365RJnQnbzUbPzFCuEan3NslIgFByUavaaFg_Vwtw)
2. Click **Extensions → Apps Script**
3. **Delete** any existing code
4. **Copy & paste** the code from: `google-apps-script/Code.gs` (in your project folder)
5. Click **Save** (💾 icon)
6. Name it: "Lutopia Vote API"

### Step 2: Deploy as Web App

1. Click **Deploy → New deployment**
2. Click the ⚙️ gear icon next to "Select type"
3. Choose **Web app**
4. Configure:
   - **Execute as**: **Me** (your@email.com)
   - **Who has access**: **Anyone** ⚠️ *Important!*
5. Click **Deploy**
6. **Authorize** when prompted:
   - Click "Authorize access"
   - Select your Google account
   - Click "Advanced" → "Go to Lutopia Vote API (unsafe)"
   - Click "Allow"
7. **Copy the URL** that appears:
   ```
   https://script.google.com/macros/s/AKfy...XXXXX.../exec
   ```

### Step 3: Update Your Code

1. Open: `src/utils/submitVote.ts`
2. Replace line 1:
   ```typescript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';
   ```
   With your URL:
   ```typescript
   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfy...XXXXX.../exec';
   ```
3. **Save the file** ✅

## ✅ Test It!

1. Open your app: http://localhost:5174
2. Click any restaurant on the map
3. Click **"✨ 點亮"** (Send Light)
4. You should see:
   - ✨ Firefly animation flies across the screen
   - "✨ 投票成功！" message appears at the top
5. Check your **Google Sheet "Votes" tab** → New row added! 🎉

## 🔍 Troubleshooting

### ❌ "投票失敗" (Vote Failed)

**Fix checklist:**
- [ ] Apps Script URL is correct in `src/utils/submitVote.ts`
- [ ] Apps Script is deployed with **"Anyone"** access
- [ ] Google Sheet has a tab named **"Votes"** (case-sensitive)
- [ ] Votes sheet has columns: `timestamp | restaurantName | voterName`

### 🧪 Test the Apps Script

Open this URL in your browser (replace with your URL):
```
https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

You should see: **"Poll API is working!"**

### 📝 Check Console

Open browser DevTools (F12) → Console tab:
- Look for errors mentioning `submitVote` or `fetch`
- If you see CORS errors, re-deploy the Apps Script with "Anyone" access

## 📊 How It Works

```
User clicks "✨ 點亮"
    ↓
Firefly animation plays
    ↓
submitVote() sends POST request
    ↓
Google Apps Script receives data
    ↓
Writes to "Votes" sheet
    ↓
Success message shows
```

## 🔐 Security Notes

- ✅ **No API keys exposed** - Apps Script URL is designed to be public
- ✅ **Rate limited** - Google automatically limits requests per user
- ✅ **Anonymous voting** - Only restaurant name and optional voter name are stored

## 📁 Files Modified

✅ **Already Updated:**
- `src/components/FoodMap.tsx` - Connected "Send Light" button to vote submission
- `src/utils/submitVote.ts` - Ready for your Apps Script URL

⚠️ **You Need to Update:**
- `src/utils/submitVote.ts` line 1 - Add your Apps Script URL

## 🎨 What's New

The "Send Light" button now:
1. ✨ Plays firefly animation
2. 📤 Submits vote to Google Sheets
3. 💬 Shows success/error message
4. 📊 Vote counts update on next page load

---

**Need help?** Check `google-apps-script/SETUP.md` for detailed screenshots and troubleshooting.
