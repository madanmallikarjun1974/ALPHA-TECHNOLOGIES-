# Live database for ALPHA TECHNOLOGIES (free, ~5 minutes)

Without this, the website runs in **demo mode**: products you add in `/owner` and enquiries from customers are stored in the browser that made them. Connect this free Google Sheets backend so that:

- products, photos, removals and testimonials you change in `/owner` appear for **every customer**, and
- every enquiry from the pop-up / contact form reaches your owner report on **any device**.

## Steps
1. Open [sheets.new](https://sheets.new) with the business Google account and name it **Alpha Technologies Website**.
2. **Extensions → Apps Script**. Delete the sample code, paste everything from `backend/Code.gs`, save.
3. **Deploy → New deployment → ⚙ Web app**. Execute as **Me**, Who has access **Anyone**. Deploy and allow the permissions.
4. Copy the **Web app URL** (ends with `/exec`).
5. Open `assets/js/config.js` and paste it: `backendUrl: 'https://script.google.com/macros/s/…/exec'`.
6. Upload the site again (GitHub), open `/owner`, log in, then **Settings → Publish catalogue to live database** once.

Photos you upload in `/owner` are saved to a Google Drive folder called *Alpha Technologies Website Photos*.
Owner password starts as `alpha@2026` — change it in **Owner → Settings**.
