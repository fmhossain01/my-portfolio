/* Shared skills data for the home Core Expertise slider and the About page indicators.
   Shared by the Node page builders and the browser (skills-slider.js).
   The indicator values are SELF-ASSESSED familiarity levels, not formal test scores
   or claims of expert-level proficiency. Edit values/labels here only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RH_SKILLS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var NOTE = 'Skill indicators are self-assessed familiarity levels based on project work and study. They are not formal test scores or a claim of expert-level proficiency in every area.';

  var CATEGORIES = [
    {
      id: 'marketing',
      label: 'Digital Marketing',
      icon: 'fa-light fa-bullhorn',
      blurb: 'Search visibility, paid media, measurement and conversion work applied across client and business projects.',
      skills: [
        { id: 'seo-strategy', name: 'SEO Strategy', level: 'Hands-on', value: 85, icon: 'fa-light fa-magnifying-glass', desc: 'Planning search priorities around business goals, audience intent and realistic opportunities.' },
        { id: 'technical-seo', name: 'Technical SEO', level: 'Hands-on', value:80, icon: 'fa-light fa-gears', desc: 'Crawlability, indexing, site structure, page experience signals and technical checks.' },
        { id: 'local-seo', name: 'Local SEO', level: 'Hands-on', value: 85, icon: 'fa-light fa-location-dot', desc: 'Local search visibility through profile optimization, citations consistency and location-focused pages.' },
        { id: 'keyword-research', name: 'Keyword Research', level: 'Hands-on', value: 86, icon: 'fa-light fa-key', desc: 'Mapping search demand, intent and difficulty into practical keyword and content plans.' },
        { id: 'competitor-analysis', name: 'Competitor Analysis', level: 'Working', value: 78, icon: 'fa-light fa-chart-simple', desc: 'Reviewing competing sites, offers and visibility gaps to inform positioning and priorities.' },
        { id: 'google-business-profile', name: 'Google Business Profile', level: 'Hands-on', value: 85, icon: 'fa-light fa-map-location-dot', desc: 'Setting up and optimizing categories, services, descriptions, photos and local signals.' },
        { id: 'google-ads', name: 'Google Ads', level: 'Working', value: 74, icon: 'fa-light fa-rectangle-ad', desc: 'Search and display campaign structure, keyword targeting, ad copy and ongoing optimization.' },
        { id: 'meta-ads', name: 'Meta Ads', level: 'Hands-on', value: 84, icon: 'fa-light fa-bullhorn', desc: 'Facebook and Instagram campaign setup, audience testing, creative iteration and budget monitoring.' },
        { id: 'tiktok-ads', name: 'TikTok Ads', level: 'Working', value: 68, icon: 'fa-light fa-mobile-screen', desc: 'Short-form video campaign setup, creative testing and audience targeting basics.' },
        { id: 'google-analytics-4', name: 'Google Analytics 4', level: 'Working', value: 76, icon: 'fa-light fa-chart-line', desc: 'Traffic, engagement and conversion reporting in GA4 to understand what is working.' },
        { id: 'google-tag-manager', name: 'Google Tag Manager', level: 'Working', value: 75, icon: 'fa-light fa-tags', desc: 'Organizing tags, triggers and conversion events without editing theme code each time.' },
        { id: 'meta-pixel', name: 'Meta Pixel', level: 'Working', value: 78, icon: 'fa-light fa-filter', desc: 'Pixel installation and event setup for tracking campaign actions and conversions.' },
        { id: 'conversion-tracking', name: 'Conversion Tracking', level: 'Working', value: 77, icon: 'fa-light fa-crosshairs', desc: 'Connecting forms, purchases and key actions to the channels that produce them.' },
        { id: 'campaign-optimization', name: 'Campaign Optimization', level: 'Working', value: 80, icon: 'fa-light fa-sliders', desc: 'Reviewing performance data and adjusting audiences, creatives, budgets and structure.' },
        { id: 'performance-marketing', name: 'Performance Marketing', level: 'Working', value: 76, icon: 'fa-light fa-bullseye', desc: 'Paid acquisition planning focused on measurable actions rather than vanity metrics.' },
        { id: 'cro', name: 'Conversion Rate Optimization', level: 'Working', value: 72, icon: 'fa-light fa-arrow-trend-up', desc: 'Reviewing key pages and forms to remove friction and improve the path to action.' }
      ]
    },
    {
      id: 'web',
      label: 'Web Development',
      icon: 'fa-light fa-code',
      blurb: 'Responsive front-end builds, content-managed websites and e-commerce stores with practical customization.',
      skills: [
        { id: 'wordpress', name: 'WordPress', level: 'Hands-on', value: 84, icon: 'fa-brands fa-wordpress', desc: 'Site setup, theme customization, page building and routine maintenance.' },
        { id: 'woocommerce', name: 'WooCommerce', level: 'Hands-on', value: 82, icon: 'fa-light fa-store', desc: 'Product setup, variations and attributes, store configuration and customization.' },
        { id: 'shopify', name: 'Shopify', level: 'Working', value: 74, icon: 'fa-brands fa-shopify', desc: 'Store setup, theme customization, sections and product structure.' },
        { id: 'html5', name: 'HTML5', level: 'Hands-on', value: 88, icon: 'fa-brands fa-html5', desc: 'Clean, semantic markup for accessible and search-friendly page structure.' },
        { id: 'css3', name: 'CSS3', level: 'Hands-on', value: 84, icon: 'fa-brands fa-css3-alt', desc: 'Layouts, responsive styling, animations and careful UI refinements.' },
        { id: 'bootstrap', name: 'Bootstrap', level: 'Hands-on', value: 82, icon: 'fa-brands fa-bootstrap', desc: 'Responsive grid systems and components for fast, consistent interfaces.' },
        { id: 'javascript', name: 'JavaScript', level: 'Working', value: 70, icon: 'fa-brands fa-js', desc: 'Interactive components, DOM behavior and practical front-end features.' },
        { id: 'tailwind-css', name: 'Tailwind CSS', level: 'Working', value: 75, icon: 'fa-light fa-wind', desc: 'Utility-first styling for custom, responsive interfaces built to match a design.' },
        { id: 'responsive-web-design', name: 'Responsive Web Design', level: 'Hands-on', value: 86, icon: 'fa-light fa-mobile-screen', desc: 'Layouts that adapt cleanly across desktop, tablet and mobile screens.' },
        { id: 'website-customization', name: 'Website Customization', level: 'Hands-on', value: 85, icon: 'fa-light fa-sliders', desc: 'Template and theme adjustments to match business needs without unnecessary rebuilds.' },
        { id: 'frontend-development', name: 'Frontend Development', level: 'Working', value: 76, icon: 'fa-light fa-code', desc: 'Turning designs into working, responsive pages with clean front-end structure.' }
      ]
    },
    {
      id: 'tools',
      label: 'Tools & Platforms',
      icon: 'fa-light fa-screwdriver-wrench',
      blurb: 'The platforms and AI tools I use to research, build, measure and create content.',
      groups: [
        {
          label: 'Marketing, Search & Web',
          items: [
            { name: 'WordPress', icon: 'fa-brands fa-wordpress', desc: 'Website building and content management' },
            { name: 'Shopify', icon: 'fa-brands fa-shopify', desc: 'E-commerce store setup and customization' },
            { name: 'Google Search Console', icon: 'fa-light fa-magnifying-glass', desc: 'Indexing, queries and search performance' },
            { name: 'Google Analytics 4', icon: 'fa-light fa-chart-line', desc: 'Traffic and conversion reporting' },
            { name: 'Google Tag Manager', icon: 'fa-light fa-tags', desc: 'Tags, triggers and conversion events' },
            { name: 'Google Ads', icon: 'fa-light fa-rectangle-ad', desc: 'Search and display campaign management' },
            { name: 'Meta Ads Manager', icon: 'fa-light fa-bullhorn', desc: 'Facebook and Instagram campaign management' },
            { name: 'Google Business Profile', icon: 'fa-light fa-map-location-dot', desc: 'Local listing and profile optimization' }
          ]
        },
        {
          label: 'AI & Content Creation',
          items: [
            { name: 'ChatGPT', icon: 'fa-light fa-robot', desc: 'Research, drafting and content ideation' },
            { name: 'Google Gemini', icon: 'fa-light fa-sparkles', desc: 'Research, analysis and writing support' },
            { name: 'Google AI Studio', icon: 'fa-light fa-brain', desc: 'Experimenting with prompts and AI workflows' },
            { name: 'Gamma', icon: 'fa-light fa-display', desc: 'Presentation and slide decks' },
            { name: 'ElevenLabs', icon: 'fa-light fa-microphone-lines', desc: 'Voiceover for video content' },
            { name: 'Suno', icon: 'fa-light fa-music', desc: 'Original background music and audio ideas' }
          ]
        }
      ]
    }
  ];

  var CATEGORY_MAP = {};
  CATEGORIES.forEach(function (c) { CATEGORY_MAP[c.id] = c; });

  function getCategory(id) { return CATEGORY_MAP[id] || null; }

  function allSkills() {
    var out = [];
    CATEGORIES.forEach(function (c) {
      (c.skills || []).forEach(function (s) { out.push(s); });
    });
    return out;
  }

  function toolNames() {
    var c = CATEGORY_MAP.tools;
    var names = [];
    if (c && c.groups) c.groups.forEach(function (g) { g.items.forEach(function (i) { names.push(i.name); }); });
    return names;
  }

  return { NOTE: NOTE, CATEGORIES: CATEGORIES, CATEGORY_MAP: CATEGORY_MAP, getCategory: getCategory, allSkills: allSkills, toolNames: toolNames };
});
