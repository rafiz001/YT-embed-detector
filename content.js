// content.js

// Store found video links (deduplicated)
let videoLinks = new Set();

// Extract video ID from various YouTube URL formats
function extractVideoId(url) {
  const patterns = [
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{11})/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

// Build canonical YouTube watch URL
function buildWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

// Scan the current document for YouTube iframes and collect links
function scanForEmbeds() {
  const iframes = document.querySelectorAll('iframe');
  let found = false;
  iframes.forEach(iframe => {
    const src = iframe.src;
    if (!src) return;
    const id = extractVideoId(src);
    if (id) {
      const watchUrl = buildWatchUrl(id);
      if (!videoLinks.has(watchUrl)) {
        videoLinks.add(watchUrl);
        found = true;
      }
    }
  });
  if (found) {
    // Save to storage so popup can read it
    chrome.storage.local.set({ youtubeLinks: Array.from(videoLinks) });
  }
}

// Initial scan
scanForEmbeds();

// Observe DOM changes to catch dynamically added iframes
const observer = new MutationObserver(() => {
  scanForEmbeds();
});
observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Listen for messages from popup – send the current list
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getLinks') {
    sendResponse({ links: Array.from(videoLinks) });
  }
  return true; // keep channel open for async response
});

// Also update storage whenever a new link is added (scanForEmbeds already does it)