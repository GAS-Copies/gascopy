/**
 * GAS File Copier by Wina
 * Web app: upload ZIP/TXT/HTML, salin nama + isi file untuk Apps Script.
 * File lain yang dibutuhkan: Index.html (tempel isi file Index.html) dan appsscript.json.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('GAS File Copier by Wina')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
