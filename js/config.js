/**
 * Form configuration — edit this file to connect the enquiry forms.
 *
 * Each form POSTs JSON to its endpoint. Options that work without a backend:
 *   - Formspree:   https://formspree.io/f/<your-id>
 *   - Web3Forms:   https://api.web3forms.com/submit   (add accessKey below)
 *   - Google Apps Script web app URL that writes to a Google Sheet
 *   - Your own API, e.g. /api/enquiries
 *
 * If an endpoint is left empty, the form falls back to opening WhatsApp
 * with the enquiry pre-filled (set whatsappNumber, digits only, with country code).
 */
window.SITE_CONFIG = {
  forms: {
    course: { endpoint: "", accessKey: "" },
    project: { endpoint: "", accessKey: "" },
  },
  whatsappNumber: "910000000000",
};
