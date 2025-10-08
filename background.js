// Handle full page navigation
chrome.webNavigation.onBeforeNavigate.addListener(
  (details) => {
    // Only redirect main frame navigation (not iframes)
    if (details.frameId === 0) {
      const url = new URL(details.url);

      // Check if it's exactly threads.com or threads.com/
      if ((url.pathname === '/' || url.pathname === '') && !url.search) {
        const newUrl = 'https://www.threads.com/following';
        chrome.tabs.update(details.tabId, { url: newUrl });
      }
    }
  },
  {
    url: [
      { hostEquals: 'threads.com', pathEquals: '/' },
      { hostEquals: 'threads.com', pathEquals: '' },
      { hostEquals: 'www.threads.com', pathEquals: '/' },
      { hostEquals: 'www.threads.com', pathEquals: '' }
    ]
  }
);

// Handle SPA navigation (history pushState/replaceState)
chrome.webNavigation.onHistoryStateUpdated.addListener(
  (details) => {
    const url = new URL(details.url);

    // Check if it's exactly threads.com or threads.com/
    if ((url.pathname === '/' || url.pathname === '') && !url.search) {
      const newUrl = 'https://www.threads.com/following';
      chrome.tabs.update(details.tabId, { url: newUrl });
    }
  },
  {
    url: [
      { hostEquals: 'threads.com' },
      { hostEquals: 'www.threads.com' }
    ]
  }
);
