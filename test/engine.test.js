import test from "node:test";
import assert from "node:assert/strict";
import { checkUrl, distance } from "../extension/phishingEngine.js";

const level = (url) => checkUrl(url).level;

test("distance counts single-character edits", () => {
  assert.equal(distance("uniswap", "uniswap"), 0);
  assert.equal(distance("un1swap", "uniswap"), 1);
  assert.equal(distance("", "abc"), 3);
});
test("genuine sites and their subdomains are clear", () => {
  for (const u of ["https://uniswap.org", "https://app.uniswap.org/swap", "https://metamask.io/"]) assert.equal(level(u), "clear", u);
});
test("blocklisted sites and their subdomains are caught", () => {
  for (const u of ["https://un1swap.org", "https://app.metamusk.io"]) assert.equal(level(u), "danger", u);
});
test("lookalikes are caught, including on a subdomain or another ending", () => {
  for (const u of ["https://uniswapp.org", "https://app.pancakeswop.finance", "https://uniswap.com-claim.net", "https://metamask.app"]) assert.equal(level(u), "danger", u);
});
test("a borrowed brand name is caught", () => {
  assert.equal(checkUrl("https://uniswap-airdrop.xyz").similarTo, "uniswap.org");
  assert.equal(checkUrl("https://metamask.io.verify-login.com").similarTo, "metamask.io");
});
test("special-character domains raise a warning", () => {
  assert.equal(level("https://xn--80ak6aa92e.com"), "warning");
});
test("ordinary sites are left alone", () => {
  for (const u of ["https://github.com", "https://wikipedia.org", "https://bbc.co.uk", "https://google.com"]) assert.equal(level(u), "clear", u);
});
test("browser pages and junk are skipped", () => {
  for (const u of ["chrome://extensions", "", "not a url"]) assert.equal(level(u), "skipped", u);
});
