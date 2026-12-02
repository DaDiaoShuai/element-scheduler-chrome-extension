chrome.runtime.onInstalled.addListener(() => console.info('[Element Scheduler] Extension installed.'));
chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type === 'ELEMENT_SELECTED') {
    console.info('[Element Scheduler] Element selected:', message.payload, 'tab:', sender.tab?.id);
    chrome.storage.local.set({ lastSelectedElement: message.payload, lastSelectedTabId: sender.tab?.id });
  }
});
