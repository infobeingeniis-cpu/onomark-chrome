/**
 * ONOMARK Name Check — popup behaviour.
 */
(function () {
	'use strict';

	var form = document.getElementById('check-form');
	var nameInput = document.getElementById('name');
	var marketSelect = document.getElementById('market');
	var runButton = document.getElementById('run');
	var resultBox = document.getElementById('result');
	var noKeyBox = document.getElementById('nokey');

	document.getElementById('open-options').addEventListener('click', function () {
		chrome.runtime.openOptionsPage();
	});

	// If the popup was opened right after a context-menu click (or the user
	// left a pending selection), prefill the name.
	chrome.storage.local.get(['pendingCheck'], function (items) {
		var pending = items && items.pendingCheck;
		if (pending && pending.name && Date.now() - pending.at < 5 * 60 * 1000) {
			nameInput.value = pending.name;
		}
	});

	window.OnomarkApi.getApiKey().then(function (key) {
		if (!key) {
			noKeyBox.hidden = false;
			form.style.display = 'none';
		}
	});

	form.addEventListener('submit', function (event) {
		event.preventDefault();

		var name = nameInput.value.trim();
		if (name.length < 2) {
			window.OnomarkRender.renderError(resultBox, 'Enter a name of at least 2 characters.');
			return;
		}

		runButton.disabled = true;
		window.OnomarkRender.renderWorking(resultBox);

		window.OnomarkApi
			.checkName(name, marketSelect.value.split(','))
			.then(function (data) {
				window.OnomarkRender.render(resultBox, data);
			})
			.catch(function (error) {
				if (error.message === 'NO_KEY') {
					noKeyBox.hidden = false;
					window.OnomarkRender.renderError(resultBox, 'Add your ONOMARK API key in the extension options first.');
				} else {
					window.OnomarkRender.renderError(resultBox, error.message);
				}
			})
			.then(function () {
				runButton.disabled = false;
			});
	});
})();
