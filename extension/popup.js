import { checkUrl } from "./phishingEngine.js";

const TITLES = {
  danger: "Likely phishing",
  warning: "Be careful",
  clear: "Nothing suspicious",
  skipped: "Not checked",
};

const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
const result = checkUrl(tab?.url ?? "");

document.body.dataset.level = result.level;
document.getElementById("title").textContent = TITLES[result.level];
document.getElementById("host").textContent = result.host ?? "";
document.getElementById("reason").textContent = result.reason;
document.getElementById("advice").hidden = result.level !== "danger";
