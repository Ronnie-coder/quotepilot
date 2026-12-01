// Empty stand-in for jsPDF's optional add-ons (html2canvas, canvg, dompurify).
// QuotePilot's PDFs use text and tables only, so these never load; leaving them out
// keeps the Cloudflare Worker under the free plan's 3 MB limit.
export default {};
