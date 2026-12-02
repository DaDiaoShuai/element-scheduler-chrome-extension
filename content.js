(() => {
  if (window.__elementSchedulerInstalled) return;
  window.__elementSchedulerInstalled = true;
  let pickerActive = false;
  let highlighted = null;
  let previousOutline = '';
  function getSelector(element) {
    if (element.id) return `#${CSS.escape(element.id)}`;
    const parts = [];
    let current = element;
    while (current && current !== document.documentElement) {
      let part = current.tagName.toLowerCase();
      if (current.classList.length) part += '.' + [...current.classList].slice(0, 2).map(CSS.escape).join('.');
      else if (current.parentElement) {
        const siblings = [...current.parentElement.children].filter(child => child.tagName === current.tagName);
        if (siblings.length > 1) part += `:nth-of-type(${siblings.indexOf(current) + 1})`;
      }
      parts.unshift(part);
      current = current.parentElement;
    }
    return parts.join(' > ');
  }
  function onMouseMove(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (highlighted && highlighted !== target) highlighted.style.outline = previousOutline;
    highlighted = target;
    previousOutline = target.style.outline;
    target.style.outline = '2px solid #315efb';
  }
  function stopPicker() {
    if (!pickerActive) return;
    pickerActive = false;
    if (highlighted) highlighted.style.outline = previousOutline;
    highlighted = null;
    document.removeEventListener('mousemove', onMouseMove, true);
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('keydown', onKeyDown, true);
    document.documentElement.style.cursor = '';
  }
  function onKeyDown(event) { if (event.key === 'Escape') stopPicker(); }
  function onClick(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
    const selected = {
      selector: getSelector(target), tagName: target.tagName.toLowerCase(),
      text: (target.innerText || target.getAttribute('aria-label') || '').trim().slice(0, 120),
      id: target.id || undefined, className: typeof target.className === 'string' ? target.className : ''
    };
    stopPicker();
    chrome.runtime.sendMessage({ type: 'ELEMENT_SELECTED', payload: selected });
    window.postMessage({ source: 'ELEMENT_SCHEDULER', type: 'ELEMENT_SELECTED', payload: selected }, '*');
  }
  function startPicker() {
    if (pickerActive) return;
    pickerActive = true;
    document.documentElement.style.cursor = 'crosshair';
    document.addEventListener('mousemove', onMouseMove, true);
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown, true);
  }
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === 'START_ELEMENT_PICKER') { startPicker(); sendResponse({ ok: true }); }
    if (message?.type === 'STOP_ELEMENT_PICKER') { stopPicker(); sendResponse({ ok: true }); }
    return true;
  });
})();
