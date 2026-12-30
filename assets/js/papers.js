/* Search and topic filter for the papers page. */
(function () {
	var form = document.getElementById('paper-search'), q = document.getElementById('q'),
		count = document.getElementById('count'), none = document.getElementById('none'),
		papers = [].slice.call(document.querySelectorAll('.paper')),
		groups = [].slice.call(document.querySelectorAll('.paper-group')),
		buttons = [].slice.call(form.querySelectorAll('[data-topic]')), topic = '';

	// Ignore case and accents, so "ohrn" finds "Öhrn".
	function plain(s) {
		return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
	}
	papers.forEach(function (p) {
		p._text = plain(['h3', '.authors', '.meta'].map(function (s) { return p.querySelector(s).textContent; }).join(' ')
			+ ' ' + p.dataset.topics.replace(/-/g, ' ') + ' ' + p.closest('.paper-group').querySelector('h2').textContent);
	});

	function update() {
		var words = plain(q.value).split(/\s+/).filter(Boolean), shown = 0;
		papers.forEach(function (p) {
			var ok = (!topic || p.dataset.topics.split(' ').indexOf(topic) > -1)
				&& words.every(function (w) { return p._text.indexOf(w) > -1; });
			p.hidden = !ok;
			if (ok) shown++;
		});
		groups.forEach(function (g) { g.hidden = !g.querySelector('.paper:not([hidden])'); });
		buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.topic === topic)); });
		count.textContent = shown === papers.length ? papers.length + ' papers' : shown + ' of ' + papers.length + ' papers';
		none.hidden = shown > 0;
	}

	// A link such as Publications.html#estimands opens with that topic selected.
	function fromHash() {
		var h = location.hash.slice(1);
		if (buttons.some(function (b) { return b.dataset.topic === h; })) { topic = h; update(); }
	}

	q.addEventListener('input', update);
	form.addEventListener('submit', function (e) { e.preventDefault(); });
	buttons.forEach(function (b) {
		b.addEventListener('click', function () { topic = b.dataset.topic; update(); });
	});
	document.getElementById('reset').addEventListener('click', function () { q.value = ''; topic = ''; update(); q.focus(); });
	window.addEventListener('hashchange', fromHash);

	document.querySelectorAll('.cite').forEach(function (b) {
		if (!navigator.clipboard) return;
		b.hidden = false;
		b.addEventListener('click', function () {
			navigator.clipboard.writeText(b.dataset.cite).then(function () { b.textContent = 'Copied'; },
				function () { b.textContent = 'Could not copy'; })
				.then(function () { setTimeout(function () { b.textContent = 'Copy citation'; }, 1800); });
		});
	});

	form.hidden = false;
	update();
	fromHash();
})();
