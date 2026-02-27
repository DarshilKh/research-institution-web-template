/* ============================================================
   IRAS – International Research & Academic Society
   script.js  |  Vanilla JavaScript – No frameworks
   ============================================================

   SECTIONS
   --------
   1. Banner Slider       – auto-advance, dots, prev/next arrows
   2. News Tabs           – News / Events / Research switching
   3. Search Highlight    – gold focus ring on search input
   4. Active Nav          – highlights clicked nav item
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     1. BANNER SLIDER
     - Auto-advances every 5 seconds
     - Clicking prev/next resets the timer
     - Dot indicators sync with current slide
  ============================================================ */
  var slides    = document.querySelectorAll('.slide');
  var dotsWrap  = document.getElementById('sliderDots');
  var prevBtn   = document.getElementById('prevBtn');
  var nextBtn   = document.getElementById('nextBtn');
  var current   = 0;
  var autoTimer = null;

  if (slides.length && dotsWrap) {

    /* Build dot buttons */
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className   = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', function () {
        goTo(i);
        resetAuto();
      });
      dotsWrap.appendChild(dot);
    });

    /* Go to a specific slide index */
    function goTo(index) {
      var dots = dotsWrap.querySelectorAll('.dot');

      /* Deactivate current */
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');

      /* Wrap index */
      current = (index + slides.length) % slides.length;

      /* Activate next */
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    /* Arrow button listeners */
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(current - 1);
        resetAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(current + 1);
        resetAuto();
      });
    }

    /* Auto-advance */
    function startAuto() {
      autoTimer = setInterval(function () {
        goTo(current + 1);
      }, 5000);
    }

    function resetAuto() {
      clearInterval(autoTimer);
      startAuto();
    }

    startAuto();
  }


  /* ============================================================
     2. NEWS TABS
     - Clicking a tab shows its panel and hides others
  ============================================================ */
  var tabLinks = document.querySelectorAll('.tab-links .tab');

  if (tabLinks.length) {
    tabLinks.forEach(function (tab) {
      tab.addEventListener('click', function (e) {
        e.preventDefault();

        var target = tab.getAttribute('data-tab');

        /* Deactivate all tabs and panels */
        tabLinks.forEach(function (t) {
          t.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(function (panel) {
          panel.classList.remove('active');
        });

        /* Activate clicked tab and matching panel */
        tab.classList.add('active');
        var panel = document.getElementById('tab-' + target);
        if (panel) {
          panel.classList.add('active');
        }
      });
    });
  }


  /* ============================================================
     3. SEARCH INPUT HIGHLIGHT
     - Gold glow on focus, removed on blur
  ============================================================ */
  var searchInput = document.getElementById('searchInput');

  if (searchInput) {
    searchInput.addEventListener('focus', function () {
      this.parentElement.style.boxShadow = '0 0 0 2px #c8a951';
      this.parentElement.style.borderColor = '#c8a951';
    });

    searchInput.addEventListener('blur', function () {
      this.parentElement.style.boxShadow = 'none';
      this.parentElement.style.borderColor = '#2a4a7c';
    });
  }


  /* ============================================================
     4. ACTIVE NAV ITEM
     - Adds .active class to clicked top-level nav item
  ============================================================ */
  var navItems = document.querySelectorAll('.nav-list > li');

  if (navItems.length) {
    navItems.forEach(function (li) {
      li.addEventListener('click', function () {
        navItems.forEach(function (el) {
          el.classList.remove('active');
        });
        li.classList.add('active');
      });
    });
  }

})();