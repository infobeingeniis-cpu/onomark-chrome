/**
 * ONOMARK Name Check — shared result renderer for the popup and the
 * context-menu result window. API-supplied strings are inserted with
 * textContent only, never as HTML.
 */
(function () {
	'use strict';

	function el(tag, className, text) {
		var node = document.createElement(tag);
		if (className) {
			node.className = className;
		}
		if (typeof text === 'string') {
			node.textContent = text;
		}
		return node;
	}

	function normalizeMatch(match) {
		var classes = '';
		if (Array.isArray(match.clases)) {
			classes = match.clases.join(', ');
		} else if (match.clases) {
			classes = String(match.clases);
		}
		return {
			name: match.denominacion || '',
			owner: match.titular || '',
			classes: classes,
			status: match.estado_registro || '',
			country: match.country || '',
			similarity: typeof match.similitud === 'number' ? Math.round(match.similitud * 100) : null,
		};
	}

	function render(container, data) {
		container.textContent = '';

		var meta = window.OnomarkApi.VERDICTS[data.verdict] || window.OnomarkApi.VERDICTS.review;
		container.appendChild(el('div', 'verdict verdict--' + meta.className, meta.label));

		if (data.explanation) {
			container.appendChild(el('p', 'explanation', data.explanation));
		}

		if (Array.isArray(data.matches) && data.matches.length) {
			var list = el('ul', 'matches');
			data.matches.forEach(function (raw) {
				var match = normalizeMatch(raw);
				var item = el('li', 'match');
				item.appendChild(el('strong', '', match.name));
				var bits = [];
				if (match.owner) {
					bits.push(match.owner);
				}
				if (match.country) {
					bits.push(match.country);
				}
				if (match.classes) {
					bits.push('Class ' + match.classes);
				}
				if (match.status) {
					bits.push(match.status);
				}
				if (match.similarity !== null) {
					bits.push(match.similarity + '% similar');
				}
				if (bits.length) {
					item.appendChild(el('span', 'match-meta', ' — ' + bits.join(' · ')));
				}
				list.appendChild(item);
			});
			container.appendChild(list);

			if (typeof data.total_matches === 'number' && data.total_matches > data.matches.length) {
				container.appendChild(
					el('p', 'meta-line', 'Showing ' + data.matches.length + ' of ' + data.total_matches + ' matches. Full written reports: onomark.com')
				);
			}
		}

		if (typeof data.credits_charged === 'number') {
			container.appendChild(
				el(
					'p',
					'meta-line',
					'Credits used: ' + data.credits_charged + (typeof data.balance_after === 'number' ? ' · Balance: ' + data.balance_after : '')
				)
			);
		}
	}

	function renderError(container, message) {
		container.textContent = '';
		container.appendChild(el('div', 'verdict verdict--error', message));
	}

	function renderWorking(container, text) {
		container.textContent = '';
		container.appendChild(el('p', 'meta-line', text || 'Checking the registers...'));
	}

	window.OnomarkRender = {
		render: render,
		renderError: renderError,
		renderWorking: renderWorking,
	};
})();
