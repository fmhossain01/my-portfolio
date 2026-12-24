/* Custom Package Builder: live indicative estimate + quotation summary.
   All price data comes from pricing-data.js (window.RH_PRICING).
   No data leaves the browser until the visitor chooses to copy or email the summary. */
(function () {
  'use strict';

  var root = document.querySelector('[data-rh-builder]');
  var P = window.RH_PRICING;
  if (!root || !P) return;

  var serviceInputs = Array.prototype.slice.call(root.querySelectorAll('[data-rh-service]'));
  var termInputs = Array.prototype.slice.call(root.querySelectorAll('[data-rh-term]'));
  var priorityInput = root.querySelector('[data-rh-priority]');
  var resetBtn = root.querySelector('[data-rh-reset]');
  var copyBtn = root.querySelector('[data-rh-copy]');
  var emailLink = root.querySelector('[data-rh-email]');
  var statusEl = root.querySelector('[data-rh-status]');
  var emptyEl = root.querySelector('[data-rh-empty]');
  var linesEl = root.querySelector('[data-rh-lines]');
  var totalsEl = root.querySelector('[data-rh-totals]');
  var disclaimerEl = root.querySelector('[data-rh-disclaimer]');

  if (!serviceInputs.length || !termInputs.length) return;

  root.classList.add('rh-builder--ready');

  function money(n) { return P.formatMoney(n); }
  function suffix(term) { return P.TERMS[term] ? P.TERMS[term].short : '/month'; }
  function termLabel(term) { return P.TERMS[term] ? P.TERMS[term].label : 'Monthly'; }

  function getState() {
    var items = serviceInputs.filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
    var termEl = termInputs.filter(function (i) { return i.checked; })[0];
    return { items: items, term: termEl ? termEl.value : 'monthly', priority: !!(priorityInput && priorityInput.checked) };
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || '';
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function row(label, value, className) {
    var div = el('div', 'rh-summary__row' + (className ? ' ' + className : ''));
    div.appendChild(el('span', 'rh-summary__row-label', label));
    div.appendChild(el('span', 'rh-summary__row-value', value));
    return div;
  }

  function appendTotals(container, side, term, isRecurring) {
    var s = side;
    if (!s.subtotal) return;
    var u = isRecurring ? suffix(term) : '';
    container.appendChild(row(isRecurring ? 'Retainer subtotal' : 'One-time subtotal', money(s.subtotal) + u));
    if (s.discount) {
      container.appendChild(row('Volume discount (' + Math.round(getQuote().discountRate * 100) + '%)', '\u2212' + money(s.discount) + u, 'is-discount'));
    }
    if (s.priority) {
      container.appendChild(row('Priority start (+' + Math.round(getQuote().priorityRate * 100) + '%)', '+' + money(s.priority) + u, 'is-priority'));
    }
    container.appendChild(row(isRecurring ? 'Estimated retainer total' : 'Estimated one-time total', money(s.total) + u, 'is-subtotal'));
  }

  var currentQuote = P.computeQuote({ items: [], term: 'monthly', priority: false });
  function getQuote() { return currentQuote; }

  function render(state) {
    var q = P.computeQuote(state);
    currentQuote = q;

    if (disclaimerEl) {
      disclaimerEl.textContent = P.DISCLAIMER;
    }

    // Quotation lines
    linesEl.innerHTML = '';
    q.lines.forEach(function (line) {
      var li = el('li', 'rh-summary__line');
      var left = el('span', 'rh-summary__line-left');
      left.appendChild(el('span', 'rh-summary__line-name', line.label));
      left.appendChild(el('span', 'rh-summary__line-type', line.type === 'recurring' ? 'Retainer' : 'One-time'));
      li.appendChild(left);
      var amount = money(line.amount) + (line.type === 'recurring' ? suffix(q.term) : ' one-time');
      li.appendChild(el('span', 'rh-summary__line-amount', amount));
      linesEl.appendChild(li);
    });

    // Totals
    totalsEl.innerHTML = '';
    if (q.recurring.subtotal) {
      var recBlock = el('div', 'rh-summary__block');
      recBlock.appendChild(el('div', 'rh-summary__block-title', 'Retainer services'));
      appendTotals(recBlock, q.recurring, q.term, true);
      totalsEl.appendChild(recBlock);
    }
    if (q.oneTime.subtotal) {
      var oneBlock = el('div', 'rh-summary__block');
      oneBlock.appendChild(el('div', 'rh-summary__block-title', 'One-time services'));
      appendTotals(oneBlock, q.oneTime, q.term, false);
      totalsEl.appendChild(oneBlock);
    }

    if (q.count) {
      var firstBlock = el('div', 'rh-summary__block rh-summary__block--first');
      var note;
      var value;
      if (q.recurring.subtotal && q.oneTime.subtotal) {
        value = money(q.firstPayment);
        note = 'First ' + q.term.toLowerCase() + ' payment + one-time services';
      } else if (q.recurring.subtotal) {
        value = money(q.recurringTotal) + suffix(q.term);
        note = q.termLabel + ' retainer estimate';
      } else {
        value = money(q.oneTimeTotal);
        note = 'One-time total';
      }
      firstBlock.appendChild(row('Estimated first payment', value, 'rh-summary__row--grand'));
      firstBlock.appendChild(el('div', 'rh-summary__first-note', note));
      totalsEl.appendChild(firstBlock);
    }

    var hasItems = q.count > 0;
    emptyEl.hidden = hasItems;
    linesEl.hidden = !hasItems;
    totalsEl.hidden = !hasItems;
    if (copyBtn) copyBtn.disabled = !hasItems;
    if (emailLink) {
      emailLink.setAttribute('aria-disabled', hasItems ? 'false' : 'true');
      emailLink.classList.toggle('is-disabled', !hasItems);
      if (hasItems) {
        var body = P.buildSummaryText(q, state) +
          '\n\n--- About my business ---\nBusiness name:\nWebsite (if any):\nMain goals:\nTimeline:\n';
        emailLink.href = 'mailto:' + P.EMAIL +
          '?subject=' + encodeURIComponent('Indicative package quote — ' + q.count + ' service' + (q.count === 1 ? '' : 's')) +
          '&body=' + encodeURIComponent(body);
      } else {
        emailLink.href = 'mailto:' + P.EMAIL;
      }
    }
    return q;
  }

  function update(announce) {
    var q = render(getState());
    if (announce) {
      if (!q.count) {
        setStatus('No services selected. Choose one or more services to see an indicative estimate.');
      } else {
        var amount = q.recurring.subtotal && q.oneTime.subtotal
          ? money(q.firstPayment) + ' estimated first payment'
          : q.recurring.subtotal
            ? money(q.recurringTotal) + suffix(q.term)
            : money(q.oneTimeTotal);
        setStatus('Estimate updated: ' + amount + ' for ' + q.count + ' selected service' + (q.count === 1 ? '' : 's') + '. Indicative only.');
      }
    }
  }

  serviceInputs.forEach(function (input) { input.addEventListener('change', function () { update(true); }); });
  termInputs.forEach(function (input) { input.addEventListener('change', function () { update(true); }); });
  if (priorityInput) priorityInput.addEventListener('change', function () { update(true); });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      serviceInputs.forEach(function (i) { i.checked = false; });
      termInputs.forEach(function (i) {
        i.checked = i.value === 'monthly';
        var card = i.closest('.rh-term');
        if (card) card.classList.toggle('is-checked', i.checked);
      });
      if (priorityInput) priorityInput.checked = false;
      syncCheckedClasses();
      update(false);
      setStatus('Selections cleared. Choose services to build a new estimate.');
    });
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var state = getState();
      var q = currentQuote;
      if (!q.count) {
        setStatus('Select at least one service before copying a summary.');
        return;
      }
      var text = P.buildSummaryText(q, state);
      function done(ok) {
        if (ok) setStatus('Summary copied to clipboard. You can paste it into an email or message.');
        else setStatus('Could not copy automatically. Use the email button or select the summary text manually.');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
  }

  if (emailLink) {
    emailLink.addEventListener('click', function (e) {
      if (!currentQuote.count) {
        e.preventDefault();
        setStatus('Select at least one service first, then request your quote by email.');
      }
    });
  }

  // Sync visual checked state classes for custom checkbox/radio cards
  function syncCheckedClasses() {
    serviceInputs.forEach(function (i) {
      var card = i.closest('.rh-option');
      if (card) card.classList.toggle('is-checked', i.checked);
    });
    termInputs.forEach(function (i) {
      var card = i.closest('.rh-term');
      if (card) card.classList.toggle('is-checked', i.checked);
    });
    if (priorityInput) {
      var pcard = priorityInput.closest('.rh-option');
      if (pcard) pcard.classList.toggle('is-checked', priorityInput.checked);
    }
  }
  root.addEventListener('change', syncCheckedClasses);

  // Load a starter bundle into the builder
  var bundleButtons = Array.prototype.slice.call(document.querySelectorAll('[data-rh-bundle]'));
  bundleButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var bundle = P.BUNDLE_MAP[btn.getAttribute('data-rh-bundle')];
      if (!bundle) return;
      if (btn.tagName === 'A') e.preventDefault();
      serviceInputs.forEach(function (i) { i.checked = bundle.items.indexOf(i.value) !== -1; });
      var term = bundle.term === 'oneTime' ? 'monthly' : bundle.term;
      termInputs.forEach(function (i) { i.checked = i.value === term; });
      if (priorityInput) priorityInput.checked = false;
      syncCheckedClasses();
      update(false);
      var q = currentQuote;
      var amount = q.recurring.subtotal ? money(q.recurringTotal) + suffix(q.term) : money(q.oneTimeTotal);
      setStatus('Loaded "' + bundle.name + '" into the builder: ' + bundle.items.length + ' services, indicative ' + amount + '. You can adjust the selection.');
      var target = document.getElementById('package-builder');
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Initial paint
  var initial = getState();
  syncCheckedClasses();
  update(false);
  setStatus('');
  // Expose a small debug API for QA (read-only helpers)
  root.rhBuilder = { getState: getState, getQuote: function () { return currentQuote; } };
})();
