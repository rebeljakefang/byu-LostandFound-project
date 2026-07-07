# Lost and Found Website

This is a custom Lost and Found website made with HTML, CSS, JavaScript, GitHub Pages, Google Sheets, and Google Apps Script.

## Pages

- `index.html` - home page
- `report.html` - custom lost item form
- `search.html` - searchable item cards
- `mission.html` - mission page

## Spreadsheet Columns

The website uses these columns:

1. Timestamp
2. First Name
3. Last Name
4. Item
5. Item Description
6. Contact Information
7. Date Lost
8. Location Lost
9. Upload a Photo of the Lost Item

## Setup

### 1. Create or open your Google Sheet

Use the response spreadsheet you already made, or create a new one.

Rename the response tab to:

`Form_Responses`

The Apps Script will also create the headers if they are missing.

### 2. Add the Apps Script

In the Google Sheet:

1. Click `Extensions`
2. Click `Apps Script`
3. Delete the starter code
4. Paste the code from `apps-script.gs`
5. Save the project

### 3. Deploy Apps Script

1. Click `Deploy`
2. Click `New deployment`
3. Select `Web app`
4. Set `Execute as` to `Me`
5. Set `Who has access` to `Anyone`
6. Click `Deploy`
7. Copy the Web app URL

### 4. Add the Web App URL

Paste the Web App URL into both files:

- `scripts/report.js`
- `scripts/search.js`

Replace:

`PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE`

### 5. Publish with GitHub Pages

1. Upload this folder to GitHub
2. Go to the repository settings
3. Go to `Pages`
4. Set source to your main branch
5. Open the GitHub Pages link

## Notes

Photos are uploaded to a Google Drive folder named `Lost and Found Photos`. The file is shared as viewable by anyone with the link so it can display on the search page.
