# Element Scheduler

Chrome Extension Manifest V3 build output.

## Install

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository root directory.

## Current features

- Inject a page element picker into the active tab.
- Highlight the element under the pointer.
- Select an element and generate a CSS selector.
- Store the last selected element in `chrome.storage.local`.
- Press Escape to cancel element selection.

## Current limitations

The scheduler and timed event execution engine are not implemented in this build yet. The target tab must remain open for the planned execution model. Chrome internal pages and the Chrome Web Store do not allow script injection.
