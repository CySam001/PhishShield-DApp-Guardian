# PhishShield: catches fake crypto sites

A Chrome extension that warns you when a web address is imitating a well-known crypto app, before you connect a wallet.

![The popup warning about uniswap-airdrop.xyz, next to the all-clear for app.uniswap.org](docs/popup.png)

## What it catches

| Trick | Example | Result |
|---|---|---|
| Swapped or added letters | `uniswapp.org` | Likely phishing |
| Borrowed brand name | `uniswap-airdrop.xyz` | Likely phishing |
| Real address used as a prefix | `metamask.io.verify-login.com` | Likely phishing |
| Special characters imitating letters | `xn--80ak6aa92e.com` | Be careful |
| The real thing | `app.uniswap.org` | Nothing suspicious |

The toolbar icon shows a red **!** or an amber **?** as the page loads. Click it for the reason.

## Try it

1. Download this repo (**Code**, then **Download ZIP**) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.

## How it works

It compares each address with a short list of genuine sites, counting how many letters you'd need to change to turn one into the other. Short names get a stricter limit, because they collide by accident. All checks happen on your computer. It never contacts your wallet and never sends your browsing anywhere.

## What it can't do

- It knows ten sites. A fake of anything else will pass.
- The blocklist is five made-up examples, not a live threat feed.
- It looks at the address only, not the page or the transaction you're signing.
- It will sometimes flag an innocent site with a similar name.

This is a proof of concept. Don't rely on it to protect real funds.

## Tests

```bash
npm test
```

By [Inalegwu Samuel](https://github.com/CySam001)
