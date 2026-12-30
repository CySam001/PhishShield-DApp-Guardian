import { TRUSTED, BLOCKED } from "./lists.js";

export function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

const belongsTo = (host, domain) => host === domain || host.endsWith("." + domain);

// Last two labels. Good enough for the names we compare against, but it does
// not understand suffixes like .co.uk.
const baseDomain = (host) => host.split(".").slice(-2).join(".");
const nameOf = (domain) => domain.split(".")[0];

// level: "danger" | "warning" | "clear" | "skipped"
export function checkUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return { level: "skipped", reason: "This page has no web address to check." };
  }
  if (!/^https?:$/.test(parsed.protocol)) {
    return { level: "skipped", reason: "Only web pages are checked." };
  }

  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");

  if (TRUSTED.some((d) => belongsTo(host, d))) {
    return { level: "clear", host, reason: "This is a known site." };
  }
  if (BLOCKED.some((d) => belongsTo(host, d))) {
    return { level: "danger", host, reason: "This site is on the blocklist." };
  }

  const base = baseDomain(host);
  for (const good of TRUSTED) {
    const allowed = nameOf(good).length <= 5 ? 1 : 2; // short names collide easily
    const same = nameOf(base) === nameOf(good);
    if (same || distance(nameOf(base), nameOf(good)) <= allowed) {
      return { level: "danger", host, similarTo: good, reason: `This address looks like ${good}, but it isn't.` };
    }
  }

  const words = host.split(/[.-]/);
  const borrowed = TRUSTED.find((d) => nameOf(d).length > 5 && words.includes(nameOf(d)));
  if (borrowed) {
    return { level: "danger", host, similarTo: borrowed, reason: `This address uses the name of ${borrowed}, but it isn't that site.` };
  }

  if (host.split(".").some((part) => part.startsWith("xn--"))) {
    return { level: "warning", host, reason: "This address uses special characters that can imitate normal letters." };
  }

  return { level: "clear", host, reason: "No warning signs found. That doesn't guarantee the site is safe." };
}
