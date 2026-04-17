// ── Epoch time display ──
// The requirement is to show Date.now() in milliseconds.
// We update it every second so it stays accurate.
 
const epochEl = document.getElementById('epoch-time');
 
function updateTime() {
  // Date.now() returns milliseconds since Jan 1 1970 (Unix epoch)
  // toLocaleString() adds comma separators so it's readable e.g. 1,713,384,291,000
  epochEl.textContent = Date.now().toLocaleString();
}
 
// Run immediately on page load, then every 1000ms
updateTime();
setInterval(updateTime, 1000);