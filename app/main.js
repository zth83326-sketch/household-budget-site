// Hearth Ledger — router, state and controls.
// State lives in localStorage under "hearth-ledger-v1" so edits survive a
// reload; "Reset to November seed data" restores the original figures.
(function () {
  'use strict';
  var KEY = 'hearth-ledger-v1';
  var VIEWS = window.HearthViews;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && Array.isArray(saved.transactions) && Array.isArray(saved.budgets)) return saved;
      }
    } catch (e) { /* corrupted storage: fall through to seed */ }
    return clone(window.HEARTH_SEED);
  }

  var state = loadState();
  var filter = { category: 'all', month: 'all', q: '' };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }

  function nextTxId() {
    return state.transactions.reduce(function (m, t) { return Math.max(m, t.id); }, 0) + 1;
  }

  function route(scroll) {
    var hash = window.location.hash || '#/';
    var path = hash.replace(/^#/, '') || '/';
    var main = document.getElementById('view');
    var title = 'Hearth Ledger';
    if (path === '/' || path === '') {
      main.innerHTML = VIEWS.renderDashboard(state);
    } else if (path === '/transactions') {
      main.innerHTML = VIEWS.renderTransactions(state, filter);
    } else if (path === '/budgets') {
      main.innerHTML = VIEWS.renderBudgets(state);
    } else if (path === '/goals') {
      main.innerHTML = VIEWS.renderGoals(state);
    } else if (path === '/insights') {
      main.innerHTML = VIEWS.renderInsights(state);
    } else {
      main.innerHTML = '<section class="card"><h1>Page not found</h1>' +
        '<p>There is no page at ' + path.replace(/</g, '&lt;') + '.</p>' +
        '<p><a class="btn primary" href="#/">Back to the dashboard</a></p></section>';
    }
    document.querySelectorAll('nav a[data-route]').forEach(function (a) {
      var r = a.getAttribute('href').replace(/^#/, '') || '/';
      if (r === path) { a.setAttribute('aria-current', 'page'); } else { a.removeAttribute('aria-current'); }
    });
    document.title = title + ' — Rivera Family Budget';
    if (scroll !== false) window.scrollTo(0, 0);
  }

  // ---- actions (event delegation, one listener for the whole page) ----
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');

    if (action === 'pay-bill') {
      var bill = state.bills.find(function (b) { return b.id === el.getAttribute('data-id'); });
      if (bill) { bill.paid = true; save(); route(); }
    }

    if (action === 'delete-tx') {
      var id = Number(el.getAttribute('data-id'));
      var tx = state.transactions.find(function (t) { return t.id === id; });
      if (tx && window.confirm('Delete this transaction?\n' + tx.merchant + ' — $' + tx.amount + ' on ' + tx.date)) {
        state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
        save(); route();
      }
    }

    if (action === 'edit-tx') {
      var txId = Number(el.getAttribute('data-id'));
      var tx2 = state.transactions.find(function (t) { return t.id === txId; });
      if (!tx2) return;
      var amount = window.prompt('New amount for ' + tx2.merchant + ' ($):', String(tx2.amount));
      if (amount === null) return;
      var n = Number(amount);
      if (!isFinite(n) || n <= 0) { window.alert('Please enter an amount over $0.'); return; }
      var merchant = window.prompt('Merchant:', tx2.merchant);
      if (merchant === null) return;
      merchant = merchant.trim();
      if (!merchant) { window.alert('Merchant cannot be empty.'); return; }
      tx2.amount = Math.round(n * 100) / 100;
      tx2.merchant = merchant;
      save(); route();
    }

    if (action === 'edit-budget') {
      var cat = el.getAttribute('data-category');
      var b = state.budgets.find(function (x) { return x.category === cat; });
      if (!b) return;
      var limit = window.prompt('Monthly limit for ' + cat + ' ($):', String(b.limit));
      if (limit === null) return;
      var n2 = Number(limit);
      if (!isFinite(n2) || n2 < 0) { window.alert('Please enter a limit of $0 or more.'); return; }
      b.limit = Math.round(n2);
      save(); route();
    }

    if (action === 'add-goal' || action === 'add-goal-custom') {
      var gid = el.getAttribute('data-id');
      var goal = state.goals.find(function (g) { return g.id === gid; });
      if (!goal) return;
      var amt;
      if (action === 'add-goal') {
        amt = Number(el.getAttribute('data-amount'));
      } else {
        var input = document.querySelector('[data-goal-input="' + gid + '"]');
        amt = input ? Number(input.value) : NaN;
      }
      if (!isFinite(amt) || amt <= 0) { window.alert('Enter an amount over $0 to add to ' + goal.name + '.'); return; }
      goal.saved = Math.round((goal.saved + amt) * 100) / 100;
      save(); route();
    }

    if (action === 'clear-filters') {
      filter = { category: 'all', month: 'all', q: '' };
      save(); route();
    }

    if (action === 'reset-data') {
      if (window.confirm('Reset everything back to the original November seed data? Your edits will be lost.')) {
        state = clone(window.HEARTH_SEED);
        filter = { category: 'all', month: 'all', q: '' };
        save(); route();
      }
    }
  });

  // ---- add-transaction form (submit delegation, survives re-renders) ----
  document.addEventListener('submit', function (ev) {
    if (ev.target.id !== 'add-tx-form') return;
    ev.preventDefault();
    var f = ev.target;
    var amount = Number(f.amount.value);
    if (!isFinite(amount) || amount <= 0) { window.alert('Please enter an amount over $0.'); return; }
    var merchant = f.merchant.value.trim();
    if (!merchant) { window.alert('Please enter a merchant.'); return; }
    state.transactions.push({
      id: nextTxId(),
      date: f.date.value || '2026-11-26',
      merchant: merchant,
      category: f.category.value,
      amount: Math.round(amount * 100) / 100,
      note: f.note.value.trim()
    });
    save();
    route();
    window.alert('Added: ' + merchant + ' — $' + amount.toFixed(2) + '.');
  });

  // ---- filters (input/change delegation) ----
  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'f-category') { filter.category = ev.target.value; route(); }
    if (ev.target.id === 'f-month') { filter.month = ev.target.value; route(); }
  });
  document.addEventListener('input', function (ev) {
    if (ev.target.id === 'f-search') {
      filter.q = ev.target.value;
      var view = document.getElementById('view');
      // Re-render, then put the cursor back in the search box.
      var pos = ev.target.selectionStart;
      route(false);
      var box = document.getElementById('f-search');
      if (box) { box.focus(); box.setSelectionRange(pos, pos); }
    }
  });

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();
})();
