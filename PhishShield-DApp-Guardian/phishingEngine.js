import goodDomains from './goodDomains.json';
import blocklist from './blocklist.json';

function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i - 1] === a[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

export function checkPhishing(url) {
  const domain = new URL(url).hostname;
  if (blocklist.includes(domain)) return { threat: true, reason: 'blocklist' };
  for (const good of goodDomains) {
    const dist = levenshtein(domain, good);
    if (dist > 0 && dist <= 2) return { threat: true, reason: 'typosquatting', similarTo: good };
  }
  return { threat: false };
}