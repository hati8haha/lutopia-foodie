// Google Apps Script Code
// Deploy this as a Web App to get the URL for your frontend

function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Votes");
    
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    
    // Get current timestamp in Taiwan timezone
    var timestamp = new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' });
    
    // Append the vote to the sheet
    sheet.appendRow([
      timestamp,
      data.restaurantName,
      data.voterName || '匿名'
    ]);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Vote recorded'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Handle GET requests (for testing)
function doGet(e) {
  return ContentService.createTextOutput('Poll API is working!');
}
