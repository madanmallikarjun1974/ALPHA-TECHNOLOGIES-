/* ============================================================
   ALPHA TECHNOLOGIES — site configuration
   Edit these values, then refresh. No build step needed.
   ============================================================ */
window.ALPHA_CONFIG = {
  company: 'ALPHA TECHNOLOGIES',
  tagline: 'The Complete Water Solution',
  contactPerson: 'Mr. Ambarish G',
  phones: ['+91 8050234914', '+91 7795006008'],
  whatsapp: '918050234914',            // number that receives WhatsApp enquiries (country code, no +)
  address: '#354, 6th Cross, 13th Main, HMT Layout, Mathikere, Bengaluru - 560054',
  mapLink: 'https://maps.app.goo.gl/yhkx8V2ep49dRcBo8',
  mapEmbedQuery: 'HMT Layout, Mathikere, Bengaluru 560054',
  businessType: 'Wholesaler & Service Provider',

  // Opening hours (IST). 0 = Sunday … 6 = Saturday. null = closed.
  hours: { 0: null, 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [9, 20] },

  /* OPTIONAL — shared live database.
     Leave empty: everything is saved in the browser (demo mode — owner and customers
     only share data on the same device).
     Paste your Google Apps Script web-app URL here (see backend/README.md) so that
     products added in /owner appear for every customer and every enquiry reaches
     the owner report on any device. */
  backendUrl: '',

  // Owner panel first-time password. Change it from Owner → Settings after the first login.
  defaultOwnerPassword: 'alpha@2026'
};
