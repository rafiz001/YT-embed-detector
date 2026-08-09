# 🎬 YouTube Embed Detector – Chrome Extension

> Instantly reveal the original YouTube watch links from any embedded video on a webpage – including `youtube-nocookie.com` embeds, dynamically loaded players, and more.

[![Chrome Web Store](https://img.shields.io/badge/Chrome-Extension-blue?logo=googlechrome)](https://chrome.google.com/webstore)
[![Made with JavaScript](https://img.shields.io/badge/Made%20with-JavaScript-F7DF1E?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![AI-Assisted](https://img.shields.io/badge/AI--Assisted-DeepSeek-4A6CF7?logo=deepseek&logoColor=white)](https://deepseek.com)
---

## 📌 Overview

Have you ever landed on a page with a YouTube embed (or a `youtube-nocookie.com` iframe) and wanted to open the actual video on YouTube to like, comment, or share it? This lightweight Chrome extension scans the current page for all YouTube embed iframes, extracts the video ID, and presents you with a clickable list of the original `youtube.com/watch?v=...` links – all in one convenient popup.

**No more hunting for the video title or URL – just one click and you're there.**

---

## ✨ Features

- **Detects all embed formats** – supports `youtube.com/embed/`, `youtube-nocookie.com/embed/`, `youtu.be/`, and `/v/` links.
- **Smart deduplication** – same video appears only once, even if embedded multiple times.
- **Live detection** – uses a `MutationObserver` to catch dynamically added iframes (lazy‑loaded, AJAX‑inserted, etc.).
- **Simple popup interface** – clean list with direct links that open in a new tab.
- **Refresh button** – manually re‑scan the page at any time.
- **Minimal permissions** – only needs access to the active tab and storage; no external tracking.
- **Fully open source** – you can audit, modify, and extend it easily.

---

## 🚀 Installation

### Option 1: Load Unpacked (Developer Mode)

1. **Download or clone** this repository:
   ```bash
   git clone https://github.com/yourusername/youtube-embed-detector.git
   ```
   (or download the ZIP and extract it)

2. Open Google Chrome and navigate to `chrome://extensions/`.

3. Enable **Developer mode** (toggle switch in the top‑right corner).

4. Click **Load unpacked** and select the folder containing the extension files (`manifest.json`, `content.js`, etc.).

5. The extension icon will appear in your toolbar. Pin it for quick access.

---

### Option 2: Pending Chrome Web Store Submission

*(You can submit it to the Chrome Web Store if you wish. Until then, side‑loading is required.)*

---

## 🕹️ Usage

1. Visit any webpage that contains a YouTube embed (e.g., news sites, blogs, forums, social media).
2. Click the extension icon (🎬) in the Chrome toolbar.
3. A popup will show a list of all YouTube videos embedded on that page.
4. Click any link to open the original video on YouTube in a new tab.
5. If new embeds are added after page load (e.g., by scrolling or clicking a “Load more” button), simply click the **Refresh** button in the popup to update the list.

---

## 🔍 How It Works

- The **content script** (`content.js`) runs on every page and scans all `<iframe>` elements.
- For each iframe `src`, it uses a set of regular expressions to extract the 11‑character video ID – whether the URL comes from `youtube.com`, `youtube-nocookie.com`, `youtu.be`, or the old `/v/` format.
- The video ID is then used to build the canonical watch URL: `https://www.youtube.com/watch?v=VIDEO_ID`.
- All found links are stored in a `Set` (to remove duplicates) and also saved to `chrome.storage.local` for retrieval.
- A `MutationObserver` watches for DOM changes (new child nodes) and re‑scans automatically.
- The **popup** (`popup.html` + `popup.js`) sends a message to the content script of the active tab to fetch the current list. If the content script isn’t ready, it falls back to the saved storage.
- When you click **Refresh**, the popup asks the content script to re‑scan and then updates the displayed links.

---

## 📁 File Structure

```
youtube-embed-detector/
├── manifest.json # Extension manifest (V3)
├── content.js    # Scans page and listens 
├── popup.html    # Popup UI
├── popup.js      # Popup logic
└── icon.png      # Extension icon 
```

---

## ⚙️ Permissions Explained

| Permission     | Why it's needed |
|----------------|----------------|
| `activeTab`    | To access the current tab’s content script and fetch the embed list. |
| `storage`      | To store the list of links temporarily so the popup can retrieve it even if the content script isn't immediately responsive. |
| `host_permissions: <all_urls>` | To run the content script on all websites (necessary to detect embeds everywhere). |

---

## 🛠️ Customisation & Development

- To support additional embed sources (e.g., `player.vimeo.com`), simply extend the `extractVideoId()` function in `content.js` with more patterns.
- If you want the extension to work on a subset of sites, adjust the `matches` field in `manifest.json`.
- The styling in `popup.html` is minimal; feel free to tailor it to your preferences.

---

## 📄 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.

---

## 🙌 Contributing

Contributions, bug reports, and feature requests are welcome!  
Please open an issue or submit a pull request.

---

## ❤️ Acknowledgements

- Inspired by the frustration of finding the “real” YouTube link behind embedded players.
- Built with vanilla JavaScript and a dash of Chrome Extensions API magic.

---

**Enjoy seamless YouTube discovery!** 🎥