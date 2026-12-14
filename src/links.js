// Official Ankahee Originals destinations. Enter your own documentary watch URL below.
export const channel = 'https://www.youtube.com/@ankaheeoriginals';
export const calculatorUrl = 'https://ankahee-originals.github.io/nine-star-ki-calculator/';
export const documentaryUrl = ''; // Paste your YouTube watch URL here, inside the quotes.
export const channelSearch = channel + '/search?query=Nine%20Star%20Ki';
export function documentaryLink(timestamp, url = documentaryUrl) {
  if (!url) return '';
  const [minutes, seconds] = timestamp.split(':').map(Number);
  const target = new URL(url);
  target.searchParams.set('t', String(minutes * 60 + seconds) + 's');
  return target.href;
}
