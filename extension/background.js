import { checkUrl } from "./phishingEngine.js";

const BADGE = {
  danger: { text: "!", color: "#C0392B" },
  warning: { text: "?", color: "#B9770E" },
};

// Check every page as it loads and mark the toolbar icon if something is off.
chrome.tabs.onUpdated.addListener((tabId, change, tab) => {
  if (!change.url && change.status !== "complete") return;
  const badge = BADGE[checkUrl(change.url || tab.url || "").level];
  chrome.action.setBadgeText({ tabId, text: badge?.text ?? "" });
  if (badge) chrome.action.setBadgeBackgroundColor({ tabId, color: badge.color });
});
