// Hearth Ledger — seed data for the Rivera household, November 2026.
// All figures are internally consistent: the transactions below add up to
// the category totals, and the category totals add up to $5,214 spent.
// Income is $7,850, so November savings are $7,850 - $5,214 = $2,636.
window.HEARTH_SEED = {
  household: {
    name: 'Rivera Family',
    month: 'November 2026',
    members: ['Maya Rivera', 'Luis Rivera', 'Sofia (9)', 'Mateo (6)'],
    income: [
      { source: 'Maya — salary', amount: 4600 },
      { source: 'Luis — salary', amount: 3250 }
    ],
    savingsTransfer: 2400
  },

  // Category budgets. "spent" is computed from transactions at runtime;
  // the numbers in the comments are what the seed transactions sum to.
  budgets: [
    { category: 'Housing', limit: 1850, color: '#2f5d46' },       // spent 1850
    { category: 'Groceries', limit: 850, color: '#7a9b6d' },      // spent 820
    { category: 'Dining Out', limit: 400, color: '#c96f4a' },     // spent 365
    { category: 'Transport', limit: 350, color: '#4a7a96' },      // spent 310
    { category: 'Utilities', limit: 260, color: '#d9a441' },      // spent 245
    { category: 'Kids & School', limit: 450, color: '#8a6fb8' },  // spent 415
    { category: 'Health', limit: 250, color: '#5a8a7a' },         // spent 225
    { category: 'Entertainment', limit: 200, color: '#b85c7a' },  // spent 198
    { category: 'Shopping', limit: 800, color: '#96684a' }        // spent 786
  ],
  // Total budget $5,410. Total spent $5,214. Remaining $196.

  // 43 transactions, 1–26 Nov 2026. Category sums:
  // Housing 1850, Groceries 820, Dining Out 365, Transport 310,
  // Utilities 245, Kids & School 415, Health 225, Entertainment 198,
  // Shopping 786 — total $5,214.
  transactions: [
    { id: 1, date: '2026-11-01', merchant: 'Maple Court Apartments', category: 'Housing', amount: 1750, note: 'Monthly rent' },
    { id: 2, date: '2026-11-02', merchant: 'FreshMart', category: 'Groceries', amount: 86, note: 'Weekly shop' },
    { id: 3, date: '2026-11-02', merchant: 'Bright Start School', category: 'Kids & School', amount: 85, note: 'School lunch plan' },
    { id: 4, date: '2026-11-03', merchant: 'Maple Court HOA', category: 'Housing', amount: 100, note: 'HOA dues' },
    { id: 5, date: '2026-11-03', merchant: 'Taco Lindo', category: 'Dining Out', amount: 42, note: 'Tuesday tacos' },
    { id: 6, date: '2026-11-04', merchant: 'Shell Station', category: 'Transport', amount: 48, note: 'Gas — Luis car' },
    { id: 7, date: '2026-11-05', merchant: 'City Power Co.', category: 'Utilities', amount: 98, note: 'Electric bill' },
    { id: 8, date: '2026-11-05', merchant: 'FreshMart', category: 'Groceries', amount: 74, note: 'Top-up shop' },
    { id: 9, date: '2026-11-06', merchant: 'City Water Dept.', category: 'Utilities', amount: 62, note: 'Water bill' },
    { id: 10, date: '2026-11-06', merchant: 'StreamBox', category: 'Entertainment', amount: 18, note: 'Monthly streaming' },
    { id: 11, date: '2026-11-07', merchant: 'FreshMart', category: 'Groceries', amount: 92, note: 'Weekly shop' },
    { id: 12, date: '2026-11-07', merchant: 'Farmacia San Juan', category: 'Health', amount: 45, note: 'Cold medicine' },
    { id: 13, date: '2026-11-08', merchant: 'Casa Verde', category: 'Shopping', amount: 210, note: 'Winter jackets for the kids' },
    { id: 14, date: '2026-11-08', merchant: 'Pizzeria Napoli', category: 'Dining Out', amount: 58, note: 'Friday pizza night' },
    { id: 15, date: '2026-11-09', merchant: 'FreshMart', category: 'Groceries', amount: 68, note: 'Top-up shop' },
    { id: 16, date: '2026-11-09', merchant: 'City Soccer League', category: 'Kids & School', amount: 120, note: 'Mateo winter season fees' },
    { id: 17, date: '2026-11-10', merchant: 'Shell Station', category: 'Transport', amount: 52, note: 'Gas — Maya car' },
    { id: 18, date: '2026-11-11', merchant: 'Sushi Yuki', category: 'Dining Out', amount: 35, note: 'Lunch with Maya' },
    { id: 19, date: '2026-11-12', merchant: 'FreshMart', category: 'Groceries', amount: 88, note: 'Weekly shop' },
    { id: 20, date: '2026-11-12', merchant: 'NetLink', category: 'Utilities', amount: 45, note: 'Internet' },
    { id: 21, date: '2026-11-13', merchant: 'Seguro Auto MX', category: 'Transport', amount: 120, note: 'Car insurance — monthly' },
    { id: 22, date: '2026-11-13', merchant: 'Cinepolis', category: 'Entertainment', amount: 65, note: 'Movie night, family of four' },
    { id: 23, date: '2026-11-14', merchant: 'FreshMart', category: 'Groceries', amount: 79, note: 'Top-up shop' },
    { id: 24, date: '2026-11-14', merchant: 'Zapateria Luna', category: 'Shopping', amount: 168, note: 'School shoes for Sofia' },
    { id: 25, date: '2026-11-14', merchant: 'El Asador', category: 'Dining Out', amount: 64, note: 'Saturday dinner out' },
    { id: 26, date: '2026-11-15', merchant: 'Libreria El Faro', category: 'Kids & School', amount: 68, note: 'Workbooks and pens' },
    { id: 27, date: '2026-11-16', merchant: 'FreshMart', category: 'Groceries', amount: 71, note: 'Weekly shop' },
    { id: 28, date: '2026-11-16', merchant: 'Clinica Dental Sonrisa', category: 'Health', amount: 130, note: 'Sofia check-up copay' },
    { id: 29, date: '2026-11-17', merchant: 'Shell Station', category: 'Transport', amount: 45, note: 'Gas — Luis car' },
    { id: 30, date: '2026-11-18', merchant: 'Cafe Aroma', category: 'Dining Out', amount: 47, note: 'Coffee and pan dulce' },
    { id: 31, date: '2026-11-18', merchant: 'Tienda Abrigo', category: 'Kids & School', amount: 92, note: 'Winter coats, second round' },
    { id: 32, date: '2026-11-19', merchant: 'FreshMart', category: 'Groceries', amount: 95, note: 'Thanksgiving prep' },
    { id: 33, date: '2026-11-19', merchant: 'Hogar y Mas', category: 'Shopping', amount: 245, note: 'New curtains and bedding' },
    { id: 34, date: '2026-11-20', merchant: 'City Gas Co.', category: 'Utilities', amount: 40, note: 'Gas bill' },
    { id: 35, date: '2026-11-20', merchant: 'Teatro Luna', category: 'Entertainment', amount: 115, note: 'Holiday show tickets' },
    { id: 36, date: '2026-11-21', merchant: 'Bistro Central', category: 'Dining Out', amount: 52, note: 'Date night' },
    { id: 37, date: '2026-11-22', merchant: 'FreshMart', category: 'Groceries', amount: 83, note: 'Weekly shop' },
    { id: 38, date: '2026-11-22', merchant: 'Farmacia San Juan', category: 'Health', amount: 50, note: 'Vitamins' },
    { id: 39, date: '2026-11-23', merchant: 'Shell Station', category: 'Transport', amount: 45, note: 'Gas — Maya car' },
    { id: 40, date: '2026-11-24', merchant: 'El Asador', category: 'Dining Out', amount: 67, note: 'Family dinner' },
    { id: 41, date: '2026-11-24', merchant: 'Bright Start School', category: 'Kids & School', amount: 50, note: 'Field trip fee' },
    { id: 42, date: '2026-11-25', merchant: 'FreshMart', category: 'Groceries', amount: 84, note: 'Weekly shop' },
    { id: 43, date: '2026-11-26', merchant: 'Mercado Navideno', category: 'Shopping', amount: 163, note: 'Christmas gifts, first batch' }
  ],

  goals: [
    { id: 'g1', name: 'Emergency fund', saved: 6000, target: 10000, monthly: 300, note: 'Six months of essentials, for peace of mind.' },
    { id: 'g2', name: 'Family vacation', saved: 1850, target: 2400, monthly: 200, note: 'Beach trip in July 2027 — flights already priced.' },
    { id: 'g3', name: 'New sofa', saved: 720, target: 1200, monthly: 100, note: 'The old one has survived two kids and one dog.' },
    { id: 'g4', name: "Kids' college", saved: 2300, target: 5000, monthly: 150, note: 'Small monthly deposits, started when Sofia was born.' }
  ],

  bills: [
    { id: 'b1', name: 'Electric — City Power Co.', amount: 98, due: '2026-11-28', paid: false },
    { id: 'b2', name: 'Rent — Maple Court', amount: 1750, due: '2026-12-01', paid: false },
    { id: 'b3', name: 'Internet — NetLink', amount: 45, due: '2026-11-30', paid: false },
    { id: 'b4', name: 'Water — City Water Dept.', amount: 62, due: '2026-12-02', paid: false },
    { id: 'b5', name: 'Car insurance — Seguro Auto MX', amount: 120, due: '2026-12-05', paid: false }
  ],

  // Monthly history, June–November 2026. October per-category spending is
  // kept so Insights can compute real month-over-month changes.
  history: [
    { month: 'Jun 2026', income: 7850, spent: 4980 },
    { month: 'Jul 2026', income: 7850, spent: 5120 },
    { month: 'Aug 2026', income: 7850, spent: 4890 },
    { month: 'Sep 2026', income: 7850, spent: 5310 },
    { month: 'Oct 2026', income: 7850, spent: 5050 },
    { month: 'Nov 2026', income: 7850, spent: 5214 }
  ],
  octoberByCategory: {
    'Housing': 1850, 'Groceries': 732, 'Dining Out': 446, 'Transport': 295,
    'Utilities': 260, 'Kids & School': 388, 'Health': 204,
    'Entertainment': 175, 'Shopping': 700
  },
  // Weekly spending in November, computed from the transactions above:
  // Nov 1–7: $2,500 (includes the $1,750 rent) · Nov 8–14: $1,172
  // Nov 15–21: $1,000 · Nov 22–26: $542
  weeklySpend: [
    { label: 'Nov 1–7', amount: 2500 },
    { label: 'Nov 8–14', amount: 1172 },
    { label: 'Nov 15–21', amount: 1000 },
    { label: 'Nov 22–26', amount: 542 }
  ]
};
