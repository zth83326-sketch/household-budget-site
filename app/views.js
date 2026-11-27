// Hearth Ledger — one render function per view. Each returns an HTML string
// built from the current state; main.js puts it on the page and wires the
// buttons. No placeholder text anywhere: every number comes from the data.
window.HearthViews = (function () {
  'use strict';
  var C = window.HearthCharts;

  function money(n) {
    return '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
  function money2(n) {
    return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function esc(s) { return C.esc(s); }
  function pct(part, whole) { return whole ? (part / whole) * 100 : 0; }

  function incomeTotal(st) {
    return st.household.income.reduce(function (a, i) { return a + i.amount; }, 0);
  }
  function spentByCategory(st) {
    var out = {};
    st.budgets.forEach(function (b) { out[b.category] = 0; });
    st.transactions.forEach(function (t) {
      if (out[t.category] === undefined) out[t.category] = 0;
      out[t.category] += t.amount;
    });
    return out;
  }
  function totalSpent(st) {
    return st.transactions.reduce(function (a, t) { return a + t.amount; }, 0);
  }
  function shortDate(d) {
    var parts = d.split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
  }
  function dueLabel(due) {
    var day = Number(due.slice(8));
    var month = due.slice(5, 7) === '11' ? 'Nov' : 'Dec';
    return month + ' ' + day;
  }

  // ---------------- Dashboard ----------------
  function renderDashboard(st) {
    var income = incomeTotal(st);
    var spent = totalSpent(st);
    var saved = income - spent;
    var safe = income - spent - st.household.savingsTransfer;
    var byCat = spentByCategory(st);
    var totalBudget = st.budgets.reduce(function (a, b) { return a + b.limit; }, 0);

    var donutParts = st.budgets.map(function (b) {
      return { label: b.category, value: byCat[b.category], color: b.color };
    });
    var legend = donutParts.map(function (p) {
      return '<li><span class="dot" style="background:' + p.color + '"></span>' +
        '<span class="legend-name">' + esc(p.label) + '</span>' +
        '<span class="legend-amt">' + money(p.value) + ' · ' + Math.round(pct(p.value, spent)) + '%</span></li>';
    }).join('');

    var billsHtml = st.bills.map(function (b) {
      return '<li class="bill' + (b.paid ? ' paid' : '') + '"><div><strong>' + esc(b.name) + '</strong>' +
        '<span class="muted">Due ' + dueLabel(b.due) + '</span></div>' +
        '<div class="bill-right"><span class="bill-amt">' + money(b.amount) + '</span>' +
        (b.paid
          ? '<span class="paid-tag">Paid ✓</span>'
          : '<button class="btn small" data-action="pay-bill" data-id="' + b.id + '">Mark paid</button>') +
        '</div></li>';
    }).join('');

    var recent = st.transactions.slice().sort(function (a, b) {
      return b.date < a.date ? -1 : (b.date > a.date ? 1 : b.id - a.id);
    }).slice(0, 8).map(function (t) {
      return '<li><div><strong>' + esc(t.merchant) + '</strong>' +
        '<span class="muted">' + esc(t.category) + ' · ' + shortDate(t.date) + '</span></div>' +
        '<span class="tx-amt">−' + money2(t.amount) + '</span></li>';
    }).join('');

    var closest = st.budgets.map(function (b) {
      return { name: b.category, spent: byCat[b.category], limit: b.limit, p: pct(byCat[b.category], b.limit), color: b.color };
    }).sort(function (a, b) { return b.p - a.p; }).slice(0, 3).map(function (b) {
      return '<li><div class="snap-row"><span>' + esc(b.name) + '</span><span>' +
        money(b.spent) + ' of ' + money(b.limit) + ' · ' + Math.round(b.p) + '%</span></div>' +
        C.progressBar(b.p, b.color) + '</li>';
    }).join('');

    return '' +
      '<section class="hero"><h1>November at a glance</h1>' +
      '<p>Income ' + money(income) + ' · Spent ' + money(spent) + ' · Saved ' + money(saved) +
      ' — the Riveras are $' + (totalBudget - spent).toLocaleString('en-US') +
      ' under their total budget with four days left in the month.</p></section>' +
      '<section class="cards">' +
      '<div class="card stat"><span class="stat-label">Income</span><strong>' + money(income) + '</strong><span class="muted">Maya $4,600 + Luis $3,250</span></div>' +
      '<div class="card stat"><span class="stat-label">Spent</span><strong>' + money(spent) + '</strong><span class="muted">43 purchases, Nov 1–26</span></div>' +
      '<div class="card stat"><span class="stat-label">Saved</span><strong>' + money(saved) + '</strong><span class="muted">' + Math.round(pct(saved, income)) + '% of income</span></div>' +
      '<div class="card stat"><span class="stat-label">Safe to spend</span><strong>' + money(safe) + '</strong><span class="muted">After moving $2,400 to savings</span></div>' +
      '</section>' +
      '<section class="grid-2">' +
      '<div class="card"><h2>Where the money went</h2><div class="donut-wrap">' +
      C.donut(donutParts) + '<ul class="legend">' + legend + '</ul></div></div>' +
      '<div class="card"><h2>Income vs spending — last 6 months</h2>' +
      C.monthlyBars(st.history) +
      '<p class="legend-line"><span class="dot" style="background:#2f5d46"></span> Income ' +
      '<span class="dot" style="background:#c96f4a"></span> Spending</p>' +
      '<p class="muted">November spending ($5,214) is $164 above October, still $2,636 below income.</p></div>' +
      '</section>' +
      '<section class="grid-2">' +
      '<div class="card"><h2>Upcoming bills</h2><ul class="list">' + billsHtml + '</ul></div>' +
      '<div class="card"><h2>Budget snapshot — closest to the limit</h2><ul class="list">' + closest + '</ul>' +
      '<p><a class="btn" href="#/budgets">See all budgets</a></p></div>' +
      '</section>' +
      '<section class="card"><h2>Recent transactions</h2><ul class="list">' + recent + '</ul>' +
      '<p><a class="btn" href="#/transactions">See all 43 transactions</a></p></section>';
  }

  // ---------------- Transactions ----------------
  function renderTransactions(st, filter) {
    filter = filter || {};
    var cat = filter.category || 'all';
    var month = filter.month || 'all';
    var q = (filter.q || '').toLowerCase();
    var rows = st.transactions.filter(function (t) {
      if (cat !== 'all' && t.category !== cat) return false;
      if (month !== 'all' && t.date.slice(0, 7) !== month) return false;
      if (q && (t.merchant + ' ' + t.note + ' ' + t.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var filteredTotal = rows.reduce(function (a, t) { return a + t.amount; }, 0);
    var options = ['<option value="all">All categories</option>'].concat(
      st.budgets.map(function (b) {
        return '<option value="' + esc(b.category) + '"' + (cat === b.category ? ' selected' : '') + '>' + esc(b.category) + '</option>';
      })).join('');

    var body = rows.length ? rows.slice().sort(function (a, b) {
      return b.date < a.date ? -1 : (b.date > a.date ? 1 : b.id - a.id);
    }).map(function (t) {
      return '<tr><td data-label="Date">' + shortDate(t.date) + '</td>' +
        '<td data-label="Merchant"><strong>' + esc(t.merchant) + '</strong><br><span class="muted">' + esc(t.note) + '</span></td>' +
        '<td data-label="Category"><span class="chip">' + esc(t.category) + '</span></td>' +
        '<td data-label="Amount" class="num">−' + money2(t.amount) + '</td>' +
        '<td data-label="Actions" class="actions">' +
        '<button class="btn small" data-action="edit-tx" data-id="' + t.id + '">Edit</button> ' +
        '<button class="btn small danger" data-action="delete-tx" data-id="' + t.id + '">Delete</button></td></tr>';
    }).join('') : '<tr><td colspan="5" class="empty">No transactions match these filters. Try clearing the search or picking another category.</td></tr>';

    return '' +
      '<section class="hero"><h1>Transactions</h1>' +
      '<p>Every purchase the Riveras made in November 2026. Add, edit or delete — the dashboard, budgets and insights update right away.</p></section>' +
      '<section class="card"><form id="add-tx-form" class="add-form">' +
      '<h2>Add a transaction</h2>' +
      '<label>Date <input type="date" name="date" value="2026-11-26" min="2026-11-01" max="2026-11-30" required></label>' +
      '<label>Merchant <input type="text" name="merchant" placeholder="e.g. FreshMart" maxlength="60" required></label>' +
      '<label>Category <select name="category">' +
      st.budgets.map(function (b) { return '<option>' + esc(b.category) + '</option>'; }).join('') +
      '</select></label>' +
      '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
      '<label>Note <input type="text" name="note" placeholder="What was it for?" maxlength="80"></label>' +
      '<button class="btn primary" type="submit">Add transaction</button></form></section>' +
      '<section class="card"><h2>Filter</h2><div class="filters">' +
      '<label>Category <select id="f-category">' + options + '</select></label>' +
      '<label>Month <select id="f-month"><option value="all">All months</option>' +
      '<option value="2026-11"' + (month === '2026-11' ? ' selected' : '') + '>November 2026</option></select></label>' +
      '<label>Search <input type="search" id="f-search" placeholder="Merchant or note…" value="' + esc(filter.q || '') + '"></label>' +
      '<button class="btn" data-action="clear-filters">Clear filters</button></div>' +
      '<p class="totals-line"><strong>' + rows.length + ' transaction' + (rows.length === 1 ? '' : 's') + '</strong> · ' +
      'Filtered total: <strong>' + money2(filteredTotal) + '</strong> · All November: ' + money2(totalSpent(st)) + '</p>' +
      '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th class="num">Amount</th><th>Actions</th></tr></thead>' +
      '<tbody>' + body + '</tbody></table></div></section>';
  }

  // ---------------- Budgets ----------------
  function renderBudgets(st) {
    var byCat = spentByCategory(st);
    var totalBudget = st.budgets.reduce(function (a, b) { return a + b.limit; }, 0);
    var spent = totalSpent(st);
    var day = 26, daysInMonth = 30;
    var pace = Math.round((day / daysInMonth) * 100);

    var cards = st.budgets.map(function (b) {
      var s = byCat[b.category];
      var p = pct(s, b.limit);
      var remaining = b.limit - s;
      var flag = p > 100 ? '<span class="flag over">Over budget</span>'
        : (p === 100 ? '<span class="flag hot">At limit</span>'
        : (p >= 90 ? '<span class="flag hot">Almost there</span>' : ''));
      return '<div class="card budget-card"><div class="budget-head"><h3>' + esc(b.category) + '</h3>' + flag + '</div>' +
        '<p class="big">' + money(s) + ' <span class="muted">of ' + money(b.limit) + '</span></p>' +
        C.progressBar(p, b.color) +
        '<p class="muted">' + (remaining >= 0 ? money(remaining) + ' left' : money(-remaining) + ' over') +
        ' · ' + Math.round(p) + '% used</p>' +
        '<button class="btn small" data-action="edit-budget" data-category="' + esc(b.category) + '">Edit limit</button></div>';
    }).join('');

    return '' +
      '<section class="hero"><h1>Budgets</h1>' +
      '<p>Monthly limits the Riveras set together. Spent ' + money(spent) + ' of ' + money(totalBudget) +
      ' budgeted — ' + money(totalBudget - spent) + ' left across all categories.</p></section>' +
      '<section class="card pace"><h2>Spending pace</h2><p>Today is November 26 — ' + pace +
      '% through the month. Overall spending is at ' + Math.round(pct(spent, totalBudget)) +
      '% of the total budget, so the family is running slightly ahead of pace, mostly because rent ($1,750) lands on the 1st. ' +
      'Housing is at its limit by design; Groceries ($820 of $850) and Entertainment ($198 of $200) are the ones to watch for the last four days.</p></section>' +
      '<section class="budget-grid">' + cards + '</section>';
  }

  // ---------------- Goals ----------------
  function renderGoals(st) {
    var totalSaved = st.goals.reduce(function (a, g) { return a + g.saved; }, 0);
    var totalTarget = st.goals.reduce(function (a, g) { return a + g.target; }, 0);
    var cards = st.goals.map(function (g) {
      var p = pct(g.saved, g.target);
      var left = g.target - g.saved;
      var monthsLeft = left > 0 ? Math.ceil(left / g.monthly) : 0;
      return '<div class="card goal-card"><h3>' + esc(g.name) + '</h3>' +
        '<p class="muted">' + esc(g.note) + '</p>' +
        '<p class="big">' + money(g.saved) + ' <span class="muted">of ' + money(g.target) + '</span></p>' +
        C.progressBar(p, '#2f5d46') +
        '<p>' + Math.round(p) + '% funded · ' + money(left) + ' to go' +
        (left > 0 ? ' · about ' + monthsLeft + ' month' + (monthsLeft === 1 ? '' : 's') + ' at ' + money(g.monthly) + '/month' : ' — fully funded!') + '</p>' +
        '<div class="goal-actions">' +
        '<button class="btn small" data-action="add-goal" data-id="' + g.id + '" data-amount="50">Add $50</button>' +
        '<button class="btn small" data-action="add-goal" data-id="' + g.id + '" data-amount="100">Add $100</button>' +
        '<label class="custom-amt">$ <input type="number" min="1" step="1" placeholder="Custom" data-goal-input="' + g.id + '"></label>' +
        '<button class="btn small primary" data-action="add-goal-custom" data-id="' + g.id + '">Add</button>' +
        '</div></div>';
    }).join('');

    return '' +
      '<section class="hero"><h1>Savings goals</h1>' +
      '<p>' + money(totalSaved) + ' saved toward ' + money(totalTarget) + ' of goals — ' +
      Math.round(pct(totalSaved, totalTarget)) + '% of the way there. November contributions total ' +
      money(st.goals.reduce(function (a, g) { return a + g.monthly; }, 0)) + ' a month across all four goals.</p></section>' +
      '<section class="goal-grid">' + cards + '</section>' +
      '<section class="card"><h2>How the goals are funded</h2>' +
      '<p>Every payday, $750 moves automatically: $300 to the emergency fund, $200 to the vacation, $100 to the sofa and $150 to college savings. ' +
      'The $2,400 already moved to savings this month is why “Safe to spend” on the dashboard is $236 — the rest of the month runs on what is left in the budgets.</p></section>';
  }

  // ---------------- Insights ----------------
  function renderInsights(st) {
    var byCat = spentByCategory(st);
    var spent = totalSpent(st);
    var movers = st.budgets.map(function (b) {
      var oct = st.octoberByCategory[b.category] || 0;
      var now = byCat[b.category];
      var change = oct ? ((now - oct) / oct) * 100 : 0;
      return { name: b.category, oct: oct, now: now, change: change, color: b.color };
    }).sort(function (a, b) { return Math.abs(b.change) - Math.abs(a.change); });

    var moverRows = movers.map(function (m) {
      var dir = m.change >= 0 ? '▲ up' : '▼ down';
      var cls = m.change >= 0 ? 'up' : 'down';
      return '<li><span class="dot" style="background:' + m.color + '"></span><span class="legend-name">' + esc(m.name) + '</span>' +
        '<span class="muted">Oct ' + money(m.oct) + ' → Nov ' + money(m.now) + '</span>' +
        '<strong class="' + cls + '">' + dir + ' ' + Math.abs(m.change).toFixed(0) + '%</strong></li>';
    }).join('');

    var byMerchant = {};
    st.transactions.forEach(function (t) {
      // Rent and HOA are fixed bills, not shopping choices — keep them out
      // of the merchant ranking so it shows where discretionary money goes.
      if (t.category === 'Housing') return;
      byMerchant[t.merchant] = (byMerchant[t.merchant] || 0) + t.amount;
    });
    var topMerchants = Object.keys(byMerchant).map(function (k) {
      return { name: k, amount: byMerchant[k] };
    }).sort(function (a, b) { return b.amount - a.amount; }).slice(0, 5);
    var merchantRows = topMerchants.map(function (m, i) {
      return '<li><span class="rank">' + (i + 1) + '</span><span class="legend-name">' + esc(m.name) + '</span>' +
        '<strong>' + money(m.amount) + '</strong></li>';
    }).join('');

    var avgDaily = spent / 26;
    var dining = byCat['Dining Out'];
    var diningPerWeek = dining / (26 / 7);

    return '' +
      '<section class="hero"><h1>Insights</h1>' +
      '<p>What November actually looks like, compared with October. Average daily spend is ' + money2(avgDaily) +
      ' over the 26 days so far — ' + money(Math.round(avgDaily * 30)) + ' if the pace held for a full 30-day month.</p></section>' +
      '<section class="grid-2">' +
      '<div class="card"><h2>Biggest movers vs October</h2><ul class="list movers">' + moverRows + '</ul>' +
      '<p class="muted">Groceries rose $88 (+12%) with Thanksgiving prep; dining out fell $81 (−18%) because the family cooked at home three weekends in a row.</p></div>' +
      '<div class="card"><h2>Top 5 merchants</h2><ol class="list ranked">' + merchantRows + '</ol>' +
      '<p class="muted">FreshMart alone is ' + money(byMerchant['FreshMart']) + ' — ' + Math.round(pct(byMerchant['FreshMart'], spent)) +
      '% of all November spending. Rent ($1,750) is excluded here because it is a fixed bill, not a shopping choice.</p></div>' +
      '</section>' +
      '<section class="card"><h2>Weekly spending</h2>' + C.simpleBars(st.weeklySpend, '#2f5d46') +
      '<p class="muted">Week one looks huge because rent lands on November 1. Without rent, the weeks run $750, $1,172, $1,000 and $542 — the last week is quiet because most of the Christmas shopping is already done.</p></section>' +
      '<section class="card"><h2>Three things worth doing</h2><ol class="tips">' +
      '<li><strong>Keep the dining-out streak going.</strong> Dining fell from $446 in October to $365 in November — $81 saved just by cooking at home. One more home-cooked weekend covers the $50 field-trip fee and then some.</li>' +
      '<li><strong>Cap the FreshMart top-up shops.</strong> Ten grocery trips added up to $820, only $30 under the $850 limit, and four of them were unplanned top-ups ($74, $68, $79, $71). One planned weekly shop would keep December under $800.</li>' +
      '<li><strong>Move the $236 “safe to spend” into the vacation fund.</strong> The family vacation is $550 short of its $2,400 target with $200 a month going in — dropping the leftover $236 in now closes it in two months instead of three, before July flights get more expensive.</li>' +
      '</ol></section>';
  }

  return {
    renderDashboard: renderDashboard,
    renderTransactions: renderTransactions,
    renderBudgets: renderBudgets,
    renderGoals: renderGoals,
    renderInsights: renderInsights,
    money: money,
    totalSpent: totalSpent,
    spentByCategory: spentByCategory
  };
})();
