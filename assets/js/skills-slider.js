/* Core Expertise: category tabs + accessible skill card slider.
   Markup is rendered server-side; without JavaScript every category panel and card is visible. */
(function () {
  'use strict';

  var root = document.querySelector('.rh-skills');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-rh-skill-tab]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-rh-skill-panel]'));
  if (!tabs.length || !panels.length) return;

  root.classList.add('rh-skills--enhanced');

  var sliders = {};
  var activeId = (tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] ||
    tabs[0]).getAttribute('data-rh-skill-tab');

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var args = arguments;
      var self = this;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () { fn.apply(self, args); }, wait);
    };
  }

  function initSlider(panel, catId) {
    var viewport = panel.querySelector('[data-rh-viewport]');
    var track = panel.querySelector('[data-rh-track]');
    var slides = Array.prototype.slice.call(panel.querySelectorAll('[data-rh-slide]'));
    var prev = panel.querySelector('[data-rh-prev]');
    var next = panel.querySelector('[data-rh-next]');
    var status = panel.querySelector('[data-rh-status]');
    var dotsWrap = panel.querySelector('[data-rh-dots]');
    if (!viewport || !track || !slides.length || !prev || !next) return null;

    var index = 0;
    var perView = 3;
    var maxIndex = 0;
    var dots = [];
    var gapSize = 24;
    var lastWidth = -1;
    var dragX = null;
    var dragY = null;

    function computePerView() {
      var w = viewport.clientWidth || window.innerWidth;
      if (w >= 980) return 3;
      if (w >= 640) return 2;
      return 1;
    }

    function computeGap() {
      var cssGap = parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap);
      return isNaN(cssGap) ? 24 : cssGap;
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      dots = [];
      for (var i = 0; i <= maxIndex; i++) {
        (function (pos) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'rh-slider__dot';
          b.setAttribute('aria-label', 'Show skills ' + (pos + 1) + ' to ' + Math.min(pos + perView, slides.length) + ' of ' + slides.length);
          b.addEventListener('click', function () { goTo(pos); });
          dotsWrap.appendChild(b);
          dots.push(b);
        })(i);
      }
      dotsWrap.hidden = maxIndex === 0;
    }

    function paint() {
      var slideWidth = slides[0].getBoundingClientRect().width || 0;
      track.style.transform = 'translate3d(' + (-index * (slideWidth + gapSize)) + 'px, 0, 0)';
      prev.disabled = index <= 0;
      next.disabled = index >= maxIndex;
      if (status) {
        status.textContent = 'Showing ' + (index + 1) + '\u2013' + Math.min(index + perView, slides.length) + ' of ' + slides.length;
      }
      slides.forEach(function (s, i) {
        var visible = i >= index && i < index + perView;
        s.classList.toggle('is-visible', visible);
        s.setAttribute('aria-hidden', visible ? 'false' : 'true');
      });
      dots.forEach(function (d, i) {
        var current = i === index;
        d.classList.toggle('is-active', current);
        if (current) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }

    function layout() {
      var newPerView = computePerView();
      var width = viewport.clientWidth;
      if (newPerView !== perView) {
        perView = newPerView;
        index = 0;
      }
      maxIndex = Math.max(0, slides.length - perView);
      if (index > maxIndex) index = maxIndex;
      gapSize = computeGap();
      var slideWidth = Math.max(0, (width - gapSize * (perView - 1)) / perView);
      slides.forEach(function (s) {
        s.style.flex = '0 0 ' + slideWidth + 'px';
        s.style.width = slideWidth + 'px';
      });
      if (dots.length !== maxIndex + 1) buildDots();
      lastWidth = width;
      paint();
    }

    function goTo(pos) {
      var nextIndex = Math.max(0, Math.min(maxIndex, pos));
      if (nextIndex === index) return;
      index = nextIndex;
      paint();
    }

    prev.addEventListener('click', function () { goTo(index - 1); });
    next.addEventListener('click', function () { goTo(index + 1); });

    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(maxIndex); }
    });

    viewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragX = e.clientX;
      dragY = e.clientY;
    });
    viewport.addEventListener('pointerup', function (e) {
      if (dragX === null) return;
      var dx = e.clientX - dragX;
      var dy = e.clientY - dragY;
      dragX = null;
      dragY = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        goTo(dx < 0 ? index + 1 : index - 1);
      }
    });
    viewport.addEventListener('pointercancel', function () { dragX = null; dragY = null; });

    var onResize = debounce(function () {
      if (panel.hidden) return;
      if (viewport.clientWidth !== lastWidth || computePerView() !== perView) layout();
    }, 120);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return { layout: layout, goTo: goTo };
  }

  // Build slider instances (including panels that start hidden; layout runs when shown)
  panels.forEach(function (panel) {
    var id = panel.getAttribute('data-rh-skill-panel');
    var slider = initSlider(panel, id);
    if (slider) sliders[id] = slider;
  });

  function activate(id, focusTab) {
    if (!panels.some(function (p) { return p.getAttribute('data-rh-skill-panel') === id; })) return;
    activeId = id;
    tabs.forEach(function (tab) {
      var selected = tab.getAttribute('data-rh-skill-tab') === id;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle('is-active', selected);
      if (selected && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      var show = panel.getAttribute('data-rh-skill-panel') === id;
      panel.hidden = !show;
      panel.classList.toggle('is-active', show);
      if (show && sliders[id]) sliders[id].layout();
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      activate(tab.getAttribute('data-rh-skill-tab'), false);
    });
    tab.addEventListener('keydown', function (e) {
      var target = null;
      if (e.key === 'ArrowRight') target = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') target = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') target = tabs[0];
      else if (e.key === 'End') target = tabs[tabs.length - 1];
      if (target) {
        e.preventDefault();
        target.focus();
        activate(target.getAttribute('data-rh-skill-tab'), false);
      }
    });
  });

  activate(activeId, false);
})();
