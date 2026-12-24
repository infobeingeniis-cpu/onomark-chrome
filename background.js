/**
 * ONOMARK Name Check — service worker.
 *
 * Adds the "Check this name with ONOMARK" context-menu entry for selected
 * text. On click it stores the selection locally and opens the result
 * window, which performs the check. The service worker itself makes no
 * network calls and reads no page content beyond the menu click event.
 */

chrome.runtime.onInstalled.addListener(function () {
	chrome.contextMenus.create({
		id: 'onomark-check-selection',
		title: 'Check "%s" with ONOMARK',
		contexts: ['selection'],
	});
});

chrome.contextMenus.onClicked.addListener(function (info) {
	if (info.menuItemId !== 'onomark-check-selection') {
		return;
	}

	var name = (info.selectionText || '').trim().slice(0, 100);
	if (name.length < 2) {
		return;
	}

	chrome.storage.local.set({ pendingCheck: { name: name, at: Date.now() } }, function () {
		chrome.windows.create({
			url: chrome.runtime.getURL('result.html'),
			type: 'popup',
			width: 430,
			height: 580,
		});
	});
});
