/**
 * ONOMARK Name Check — context-menu result window.
 * Reads the pending selection stored by the service worker and runs the
 * check automatically.
 */
(function () {
	'use strict';

	var resultBox = document.getElementById('result');
	var queryLine = document.getElementById('query-line');

	chrome.storage.local.get(['pendingCheck'], function (items) {
		var pending = items && items.pendingCheck;
		chrome.storage.local.remove('pendingCheck');

		if (!pending || !pending.name) {
			window.OnomarkRender.renderError(resultBox, 'No name was selected. Select a name on any page, right-click and choose "Check with ONOMARK".');
			return;
		}

		queryLine.textContent = 'Checking: ' + pending.name;
		window.OnomarkRender.renderWorking(resultBox);

		window.OnomarkApi
			.checkName(pending.name, ['US', 'CA'])
			.then(function (data) {
				window.OnomarkRender.render(resultBox, data);
			})
			.catch(function (error) {
				if (error.message === 'NO_KEY') {
					window.OnomarkRender.renderError(resultBox, 'Add your ONOMARK API key first: right-click the ONOMARK toolbar icon and choose Options.');
				} else {
					window.OnomarkRender.renderError(resultBox, error.message);
				}
			});
	});
})();
