# Threads Auto Following

A Chrome extension that automatically redirects https://threads.com/ to https://threads.com/following, ensuring you always see your following feed instead of the algorithmic "For You" feed.

## Features

- Automatically redirects the Threads homepage to the following feed
- Handles both full page navigation and SPA (Single Page Application) navigation
- Works seamlessly with back/forward browser buttons

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked"
5. Select the directory containing this extension

## Files

- `manifest.json` - Extension configuration
- `background.js` - Service worker that handles full page navigation
- `content.js` - Content script that handles SPA navigation within the page

## How it Works

The extension uses two approaches to ensure reliable redirection:

1. **Background Service Worker**: Listens for navigation events (`onBeforeNavigate` and `onHistoryStateUpdated`) to catch full page loads and history state changes
2. **Content Script**: Monitors URL changes from within the page using MutationObserver and popstate events to catch client-side routing

## License

Public Domain (Unlicense) - see [UNLICENSE](UNLICENSE) file for details

## Credits

Originally generated with [Claude Code](https://claude.com/claude-code)
