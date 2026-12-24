/**
 * ONOMARK Name Check — options page behaviour.
 */
(function () {
	'use strict';

	var keyInput = document.getElementById('api-key');
	var status = document.getElementById('status');

	window.OnomarkApi.getApiKey().then(function (key) {
		if (key) {
			keyInput.value = key;
		}
	});

	document.getElementById('options-form').addEventListener('submit', function (event) {
		event.preventDefault();
		var key = keyInput.value.trim();
		chrome.storage.local.set({ apiKey: key }, function () {
			status.textContent = key ? 'Key saved in this browser.' : 'Key removed.';
		});
	});

	document.getElementById('test').addEventListener('click', function () {
		var key = keyInput.value.trim();
		chrome.storage.local.set({ apiKey: key }, function () {
			status.textContent = 'Testing...';
			window.OnomarkApi
				.testConnection()
				.then(function (result) {
					status.textContent =
						'Connection OK. Your key works.' +
						(typeof result.balance_after === 'number' ? ' Credit balance after the test: ' + result.balance_after + '.' : '');
				})
				.catch(function (error) {
					status.textContent = error.message === 'NO_KEY' ? 'Paste a key first.' : error.message;
				});
		});
	});
})();
