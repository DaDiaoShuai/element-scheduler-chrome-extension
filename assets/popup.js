const statusText = document.querySelector('#status span:last-child');
document.querySelector('#pick').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || /^(chrome|edge|about|chrome-extension):/.test(tab.url)) {
    statusText.textContent = '当前页面不支持注入脚本，请切换到普通网页。';
    return;
  }
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
    const result = await chrome.tabs.sendMessage(tab.id, { type: 'START_ELEMENT_PICKER' });
    statusText.textContent = result?.ok ? '选择器已启动，请在网页中点击目标元素。' : '选择器启动失败。';
  } catch (error) {
    statusText.textContent = '无法启动选择器，请刷新网页后重试。';
  }
});
