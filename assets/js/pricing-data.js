/* Indicative pricing data + estimate calculator for the Rakib Hossain portfolio.
   Shared by the Node page builders and the browser (Custom Package Builder).
   IMPORTANT: every figure here is a configurable, clearly-labelled INDICATIVE planning
   estimate. It is not an official rate card and not a binding quotation. Edit the values
   in this single file to update every price shown on the website. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RH_PRICING = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CURRENCY = 'USD';
  var EMAIL = 'Mahbubrakib695@gmail.com';
  var DISCLAIMER = 'Indicative planning estimate only — not an official rate card or binding quotation. Final pricing is confirmed in writing after a scope review.';
  var PRIORITY_RATE = 0.20;

  var TERMS = {
    weekly: { label: 'Weekly', short: '/week', factor: 0.3, blurb: 'Week-to-week billing for retainer services.' },
    monthly: { label: 'Monthly', short: '/month', factor: 1, blurb: 'Month-to-month billing for retainer services.' },
    yearly: { label: 'Yearly', short: '/year', factor: 10, blurb: '12 months billed together at 10x the monthly rate.' }
  };

  var GROUPS = [
    {
      id: 'marketing',
      label: 'Digital Marketing',
      icon: 'fa-light fa-bullhorn',
      blurb: 'Earn visibility, attract the right audience and turn attention into measurable results.'
    },
    {
      id: 'web',
      label: 'Web Development & Design',
      icon: 'fa-light fa-code',
      blurb: 'Build fast, responsive websites and online stores that are easy to manage and ready to convert.'
    }
  ];

  /* type: 'recurring' = retainer (weekly / monthly / yearly term applies)
           'oneTime'   = fixed project or one-time service (term does not change the amount) */
  var SERVICES = [
    /* ---------- Digital Marketing ---------- */
    { id: 'seo-growth', group: 'marketing', label: 'SEO Growth Retainer', type: 'recurring', rate: 250, desc: 'Ongoing on-page, technical and local SEO, keyword research and monthly reporting.' },
    { id: 'ecommerce-seo', group: 'marketing', label: 'E-commerce SEO Retainer', type: 'recurring', rate: 200, desc: 'Category, product and internal-linking SEO for online stores.' },
    { id: 'google-ads', group: 'marketing', label: 'Google Ads / PPC Management', type: 'recurring', rate: 250, desc: 'Search, display and remarketing campaigns with continuous optimization.' },
    { id: 'meta-ads', group: 'marketing', label: 'Meta Ads (Facebook & Instagram)', type: 'recurring', rate: 220, desc: 'Campaign structure, audience targeting, creative testing and optimization.' },
    { id: 'tiktok-ads', group: 'marketing', label: 'TikTok Ads Management', type: 'recurring', rate: 180, desc: 'Short-form video campaign setup, creative testing and optimization.' },
    { id: 'seo-audit', group: 'marketing', label: 'SEO Audit & Keyword Research', type: 'oneTime', rate: 150, desc: 'Technical and on-page audit, keyword map and a prioritized action plan.' },
    { id: 'gbp-optimization', group: 'marketing', label: 'Google Business Profile Optimization', type: 'oneTime', rate: 120, desc: 'Categories, services, description, photos and local search signals.' },
    { id: 'analytics-setup', group: 'marketing', label: 'GA4, GTM & Meta Pixel Setup', type: 'oneTime', rate: 180, desc: 'Analytics 4, Tag Manager and Meta Pixel with the key conversion events.' },
    { id: 'cro-review', group: 'marketing', label: 'CRO Review & Page Improvements', type: 'oneTime', rate: 200, desc: 'A friction review of key pages with prioritized conversion improvements.' },
    /* ---------- Web Development & Design ---------- */
    { id: 'business-website', group: 'web', label: 'Business Website Design & Build', type: 'oneTime', rate: 450, desc: 'Up to five responsive pages built around your services and goals.' },
    { id: 'landing-page', group: 'web', label: 'Landing Page Design & Build', type: 'oneTime', rate: 120, desc: 'A single conversion-focused page for a campaign, launch or offer.' },
    { id: 'wordpress-build', group: 'web', label: 'WordPress Development', type: 'oneTime', rate: 380, desc: 'WordPress setup, theme customization and page building.' },
    { id: 'woocommerce-build', group: 'web', label: 'WooCommerce Store Development', type: 'oneTime', rate: 450, desc: 'Store setup, products, variations, checkout and payment basics.' },
    { id: 'shopify-build', group: 'web', label: 'Shopify Store Development & Customization', type: 'oneTime', rate: 420, desc: 'New store setup or theme customization, sections and product structure.' },
    { id: 'website-customization', group: 'web', label: 'Website Customization', type: 'oneTime', rate: 180, desc: 'Section redesigns, layout fixes and template refinements.' },
    { id: 'speed-optimization', group: 'web', label: 'Speed & Technical SEO Optimization', type: 'oneTime', rate: 150, desc: 'Core Web Vitals, asset cleanup and on-site technical SEO basics.' },
    { id: 'website-maintenance', group: 'web', label: 'Website Maintenance & Bug Fixing', type: 'recurring', rate: 90, desc: 'Updates, backups, small content changes and fixes each month.' }
  ];

  /* Bundle presets: prices are calculated with the same rules as the builder,
     so the bundle figure shown always matches what the builder displays. */
  var BUNDLES = [
    {
      id: 'startup-launch',
      name: 'Startup Launch Kit',
      badge: 'For new businesses',
      icon: 'fa-light fa-rocket-launch',
      term: 'oneTime',
      items: ['business-website', 'gbp-optimization', 'analytics-setup'],
      blurb: 'Everything a new business needs to get online properly: a professional website, a complete Google Business Profile and conversion tracking from day one.',
      forWho: 'New local businesses preparing to launch'
    },
    {
      id: 'local-growth',
      name: 'Local Growth Bundle',
      badge: 'For local service businesses',
      icon: 'fa-light fa-chart-line',
      term: 'monthly',
      items: ['seo-growth', 'meta-ads'],
      blurb: 'Build steady local visibility with an ongoing SEO retainer while a managed Meta Ads campaign brings your offer in front of nearby customers.',
      forWho: 'Established local businesses that want more inquiries'
    },
    {
      id: 'online-store',
      name: 'Online Store Launch',
      badge: 'For e-commerce',
      icon: 'fa-light fa-store',
      term: 'oneTime',
      items: ['woocommerce-build', 'analytics-setup', 'speed-optimization'],
      blurb: 'Launch a WooCommerce store with clean tracking and a fast, technically sound foundation so you can see what is working from the first sale.',
      forWho: 'Small sellers starting an online store'
    }
  ];

  /* Engagement models shown on the Services page and linked from the homepage. */
  var MODELS = [
    {
      id: 'weekly', name: 'Weekly Sprint', price: 'From $75', per: '/week', icon: 'fa-light fa-bolt',
      blurb: 'A focused push for a launch, campaign start or a specific fix that cannot wait.',
      features: ['One-week focused sprint', 'Clearly defined deliverable', 'Short feedback loop', 'Ideal for quick campaign or page tasks']
    },
    {
      id: 'monthly', name: 'Monthly Retainer', price: 'From $250', per: '/month', icon: 'fa-light fa-calendar-days', active: true,
      blurb: 'Ongoing SEO, paid ads or website care with a steady plan and regular reporting.',
      features: ['Continuous management', 'Monthly priorities and reporting', 'Flexible scope across channels', 'Best fit for long-term growth']
    },
    {
      id: 'yearly', name: 'Yearly Partnership', price: 'From $2,500', per: '/year', icon: 'fa-light fa-handshake',
      blurb: 'Twelve months of continuous support, billed once at 10x the monthly rate.',
      features: ['12 months of continuous work', 'Quarterly roadmap reviews', 'Priority communication', 'One invoice for the year']
    },
    {
      id: 'project', name: 'Project-Based', price: 'From $450', per: '/project', icon: 'fa-light fa-diagram-project',
      blurb: 'A defined outcome such as a website build or store launch, delivered against milestones.',
      features: ['Fixed scope and timeline', 'Milestone-based delivery', 'Clear handover notes', 'Great for websites and store launches']
    },
    {
      id: 'one-time', name: 'One-Time Service', price: 'From $120', per: 'one-time', icon: 'fa-light fa-circle-check',
      blurb: 'A single, targeted deliverable such as an audit, tracking setup, landing page or profile optimization.',
      features: ['Single fixed deliverable', 'No ongoing commitment', 'Actionable recommendations', 'Can be added to any retainer']
    }
  ];

  var SERVICE_MAP = {};
  SERVICES.forEach(function (s) { SERVICE_MAP[s.id] = s; });
  var BUNDLE_MAP = {};
  BUNDLES.forEach(function (b) { BUNDLE_MAP[b.id] = b; });

  function getDiscountRate(count) {
    if (count >= 4) return 0.15;
    if (count >= 2) return 0.10;
    return 0;
  }

  function formatMoney(n) {
    var v = Math.round(Number(n || 0) * 100) / 100;
    var neg = v < 0;
    var parts = String(Math.abs(v)).split('.');
    var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    var out = parts[1] ? whole + '.' + parts.slice(1).join('') : whole;
    return (neg ? '-$' : '$') + out;
  }

  function round2(n) { return Math.round(n * 100) / 100; }

  /* state = { items: [serviceId, ...], term: 'weekly' | 'monthly' | 'yearly', priority: boolean } */
  function computeQuote(state) {
    state = state || {};
    var input = Array.isArray(state.items) ? state.items : [];
    var unique = [];
    input.forEach(function (id) { if (SERVICE_MAP[id] && unique.indexOf(id) === -1) unique.push(id); });
    var term = TERMS[state.term] ? state.term : 'monthly';
    var termFactor = TERMS[term].factor;

    var lines = unique.map(function (id) {
      var s = SERVICE_MAP[id];
      var recurring = s.type === 'recurring';
      var amount = recurring ? Math.round(s.rate * termFactor) : s.rate;
      return {
        id: s.id, group: s.group, label: s.label, desc: s.desc, type: s.type, rate: s.rate,
        amount: amount, billing: recurring ? TERMS[term].short : 'one-time', term: recurring ? term : null
      };
    });

    var recSubtotal = 0, oneSubtotal = 0;
    lines.forEach(function (l) { if (l.type === 'recurring') recSubtotal += l.amount; else oneSubtotal += l.amount; });

    var discountRate = getDiscountRate(lines.length);
    var priorityRate = state.priority ? PRIORITY_RATE : 0;

    function side(subtotal) {
      if (!subtotal) return { subtotal: 0, discount: 0, afterDiscount: 0, priority: 0, total: 0 };
      var discount = Math.round(subtotal * discountRate);
      var afterDiscount = subtotal - discount;
      var priority = Math.round(afterDiscount * priorityRate);
      return { subtotal: subtotal, discount: discount, afterDiscount: afterDiscount, priority: priority, total: afterDiscount + priority };
    }

    var rec = side(recSubtotal);
    var one = side(oneSubtotal);

    return {
      term: term,
      termLabel: TERMS[term].label,
      termShort: TERMS[term].short,
      lines: lines,
      count: lines.length,
      discountRate: discountRate,
      priorityRate: priorityRate,
      priority: !!state.priority,
      recurring: rec,
      oneTime: one,
      recurringTotal: rec.total,
      oneTimeTotal: one.total,
      firstPayment: rec.total + one.total,
      currency: CURRENCY,
      disclaimer: DISCLAIMER
    };
  }

  /* Summary text used by the "Copy summary" and "Request this quote by email" actions. */
  function buildSummaryText(quote, state) {
    var out = [];
    out.push('Rakib Hossain — Indicative Package Estimate');
    out.push('(Not an official quotation. Final pricing is confirmed after a scope review.)');
    out.push('');
    out.push('Billing term for retainer services: ' + quote.termLabel);
    out.push('Selected services (' + quote.count + '):');
    if (!quote.count) {
      out.push('  - None selected');
    } else {
      quote.lines.forEach(function (l) {
        out.push('  - ' + l.label + ' — ' + formatMoney(l.amount) + (l.type === 'recurring' ? l.billing : ' one-time'));
      });
    }
    out.push('');
    if (quote.recurring.subtotal) {
      out.push('Retainer subtotal: ' + formatMoney(quote.recurring.subtotal) + quote.termShort);
      if (quote.recurring.discount) out.push('Volume discount (' + Math.round(quote.discountRate * 100) + '%): -' + formatMoney(quote.recurring.discount) + quote.termShort);
      if (quote.recurring.priority) out.push('Priority start (+' + Math.round(quote.priorityRate * 100) + '%): +' + formatMoney(quote.recurring.priority) + quote.termShort);
      out.push('Estimated retainer total: ' + formatMoney(quote.recurring.total) + quote.termShort);
    }
    if (quote.oneTime.subtotal) {
      out.push('One-time subtotal: ' + formatMoney(quote.oneTime.subtotal));
      if (quote.oneTime.discount) out.push('Volume discount (' + Math.round(quote.discountRate * 100) + '%): -' + formatMoney(quote.oneTime.discount));
      if (quote.oneTime.priority) out.push('Priority start (+' + Math.round(quote.priorityRate * 100) + '%): +' + formatMoney(quote.oneTime.priority));
      out.push('Estimated one-time total: ' + formatMoney(quote.oneTime.total));
    }
    if (quote.recurring.subtotal && quote.oneTime.subtotal) {
      out.push('Estimated first payment: ' + formatMoney(quote.firstPayment) + ' (first ' + quote.term + ' period + one-time services)');
    } else if (!quote.count) {
      out.push('Estimated total: $0');
    }
    out.push('');
    out.push('Discounts: 10% for 2–3 selected services, 15% for 4 or more. Priority start adds 20%.');
    out.push(quote.disclaimer);
    out.push('');
    out.push('Next step: reply to this email with a short description of your business, goals and timeline so the scope can be reviewed and an official quotation prepared.');
    return out.join('\n');
  }

  /* Bundle figures are derived through the same calculator for consistency. */
  function bundleQuote(bundleId) {
    var b = BUNDLE_MAP[bundleId];
    if (!b) return null;
    return computeQuote({ items: b.items, term: b.term === 'oneTime' ? 'monthly' : b.term, priority: false });
  }

  return {
    CURRENCY: CURRENCY, EMAIL: EMAIL, DISCLAIMER: DISCLAIMER, PRIORITY_RATE: PRIORITY_RATE,
    TERMS: TERMS, GROUPS: GROUPS, SERVICES: SERVICES, BUNDLES: BUNDLES, MODELS: MODELS,
    SERVICE_MAP: SERVICE_MAP, BUNDLE_MAP: BUNDLE_MAP,
    getDiscountRate: getDiscountRate, computeQuote: computeQuote, bundleQuote: bundleQuote,
    formatMoney: formatMoney, buildSummaryText: buildSummaryText, round2: round2
  };
});
