export function GET() {
  const urls = ['', 'how-it-works/', 'guide/', 'examples/', 'faq/'];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(path => `<url><loc>https://agentground.netlify.app/${path}</loc></url>`).join('')}</urlset>`, { headers: {'Content-Type': 'application/xml'} });
}
