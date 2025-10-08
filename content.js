// Monitor for URL changes in SPA
const checkAndRedirect = () => {
  const currentPath = window.location.pathname;
  const currentSearch = window.location.search;

  // If we're on the root page without query params, redirect to /following
  if ((currentPath === '/' || currentPath === '') && !currentSearch) {
    window.location.href = '/following';
  }
};

// Check immediately
checkAndRedirect();

// Monitor for changes using MutationObserver and navigation events
let lastUrl = location.href;
new MutationObserver(() => {
  const currentUrl = location.href;
  if (currentUrl !== lastUrl) {
    lastUrl = currentUrl;
    checkAndRedirect();
  }
}).observe(document, { subtree: true, childList: true });

// Also listen for popstate (back/forward navigation)
window.addEventListener('popstate', checkAndRedirect);
