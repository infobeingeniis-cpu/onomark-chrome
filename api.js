/**
 * ONOMARK Name Check — shared API client.
 *
 * The only network call this extension makes is to the ONOMARK API gateway,
 * authenticated with the user's own API key. No analytics, no tracking,
 * no other endpoints.
 */
(function () {
	'use strict';

	var GATEWAY = 'https://nqnqpbusjrsartwjfznu.supabase.co/functions/v1/onomark-gateway';

	function getApiKey() {
		return new Promise(function (resolve) {
			chrome.storage.local.get(['apiKey'], function (items) {
				resolve(items && items.apiKey ? String(items.apiKey) : '');
			});
		});
	}

	function errorForStatus(status, body) {
		switch (status) {
			case 401:
				return 'The ONOMARK API rejected your API key. Check the key in the extension options.';
			case 402:
				return 'Your ONOMARK account is out of credits. Top up in your ONOMARK panel.';
			case 403:
				return 'This ONOMARK API key has been revoked. Create a new key in your ONOMARK panel.';
			case 429:
				return 'The ONOMARK API rate limit was reached. Try again in a moment.';
			case 502:
				return 'A register source did not answer, so the check could not be completed. The charge was refunded in full.';
			case 400:
				if (body && body.detail) {
					return 'The ONOMARK API could not process that request: ' + body.detail;
				}
				if (body && typeof body.error === 'string' && body.error.indexOf(' ') !== -1) {
					// Some gateway 400s carry the human-readable message in `error`.
					return 'The ONOMARK API could not process that request: ' + body.error;
				}
				return 'The ONOMARK API could not process that request.';
			default:
				return 'The ONOMARK API returned an error (HTTP ' + status + '). Try again later.';
		}
	}

	function post(path, payload, apiKey) {
		return fetch(GATEWAY + path, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'x-api-key': apiKey,
			},
			body: JSON.stringify(payload),
		}).then(function (response) {
			return response
				.json()
				.catch(function () {
					return {};
				})
				.then(function (body) {
					if (!response.ok) {
						throw new Error(errorForStatus(response.status, body));
					}
					return body;
				});
		});
	}

	/**
	 * Run a trademark name check.
	 * @param {string} name Name to examine (2-100 characters).
	 * @param {string[]} countries Registers to search: any of ['US', 'CA'].
	 * @returns {Promise<object>} The gateway `data` object plus envelope fields.
	 */
	function checkName(name, countries) {
		return getApiKey().then(function (apiKey) {
			if (!apiKey) {
				throw new Error('NO_KEY');
			}
			return post('/v1/trademarks/search', { name: name, countries: countries, limit: 10 }, apiKey).then(function (body) {
				var data = body.data || {};
				data.credits_charged = typeof body.credits_charged === 'number' ? body.credits_charged : null;
				data.balance_after = typeof body.balance_after === 'number' ? body.balance_after : null;
				return data;
			});
		});
	}

	/**
	 * Cheapest live probe of the saved key (email validation, 1 credit).
	 * @returns {Promise<object>} Envelope fields: credits_charged, balance_after.
	 */
	function testConnection() {
		return getApiKey().then(function (apiKey) {
			if (!apiKey) {
				throw new Error('NO_KEY');
			}
			return post('/v1/validate/email', { email: 'test@example.com' }, apiKey).then(function (body) {
				return {
					credits_charged: typeof body.credits_charged === 'number' ? body.credits_charged : null,
					balance_after: typeof body.balance_after === 'number' ? body.balance_after : null,
				};
			});
		});
	}

	var VERDICTS = {
		conflict: { label: 'Conflict: an identical live trademark was found.', className: 'conflict' },
		high_risk: { label: 'High risk: very similar live trademarks were found.', className: 'high_risk' },
		review: { label: 'Review recommended: similar live trademarks exist.', className: 'review' },
		clear: { label: 'Clear: no identical or similar live trademarks were found in the searched registers.', className: 'clear' },
	};

	window.OnomarkApi = {
		GATEWAY: GATEWAY,
		getApiKey: getApiKey,
		checkName: checkName,
		testConnection: testConnection,
		VERDICTS: VERDICTS,
	};
})();
