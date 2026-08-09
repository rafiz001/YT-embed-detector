// popup.js

const linksList = document.getElementById('links');
const noLinksMsg = document.getElementById('no-links');
const refreshBtn = document.getElementById('refreshBtn');

// Request the current list of links from the content script
function fetchLinks() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab) return;

    // Send message to content script
    chrome.tabs.sendMessage(tab.id, { action: 'getLinks' }, (response) => {
      if (chrome.runtime.lastError) {
        // Content script may not be ready or injected – fallback to storage
        chrome.storage.local.get(['youtubeLinks'], (data) => {
          displayLinks(data.youtubeLinks || []);
        });
        return;
      }
      if (response && response.links) {
        displayLinks(response.links);
      } else {
        displayLinks([]);
      }
    });
  });
}

// Display the links in the popup
function displayLinks(links) {
  linksList.innerHTML = '';
  if (!links || links.length === 0) {
    noLinksMsg.style.display = 'block';
    return;
  }
  noLinksMsg.style.display = 'none';
  links.forEach(url => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = url;
    a.textContent = url;
    a.target = '_blank';
    li.appendChild(a);
    linksList.appendChild(li);
  });
}

// Refresh button – re‑scan and update
refreshBtn.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'refresh' }, () => {
      // After refresh, fetch again
      setTimeout(fetchLinks, 200);
    });
  });
});

// Initial load
fetchLinks();