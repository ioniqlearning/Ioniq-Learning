/* Ioniq Learning Academy — tiny script: theme toggle, mobile menu, motion.
   No dependencies. Safe if JS is blocked: the site still works. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'ioniq-theme';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Motion styles only switch on when this script is running, so with JS off
     nothing is ever left hidden. */
  if (!reduceMotion) root.classList.add('anim');

  /* --- theme --- */
  function saved() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }
  function apply(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
  }
  apply(saved() || 'light');

  function toggleTheme() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    var next = isDark ? 'light' : 'dark';
    if (!reduceMotion) {
      root.classList.add('theme-fade');
      window.setTimeout(function () { root.classList.remove('theme-fade'); }, 340);
    }
    apply(next);
    try { localStorage.setItem(STORE, next); } catch (e) {}
    syncButtons();
  }
  function syncButtons() {
    var dark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
      b.textContent = dark ? '\u2600' : '\u263D';
    });
  }

  /* --- mobile menu --- */
  function setMenuOpen(open) {
    var nav = document.getElementById('primary-nav');
    var btn = document.querySelector('[data-menu-toggle]');
    if (!nav || !btn) return;

    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.setAttribute('title', open ? 'Close menu' : 'Open menu');
    btn.textContent = open ? '\u00d7' : '\u2630';
    if (open) {
      var firstLink = nav.querySelector('a');
      if (firstLink) {
        window.setTimeout(function () {
          if (nav.classList.contains('open')) firstLink.focus();
        }, 0);
      }
    }
  }

  function toggleMenu() {
    var nav = document.getElementById('primary-nav');
    if (nav) setMenuOpen(!nav.classList.contains('open'));
  }

  /* --- scroll reveal: fade up once, the first time an element enters view --- */
  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    var sel = [
      '.hero .eyebrow', '.hero h1', '.hero .lede', '.hero .btn', '.hero .sheetframe',
      '.page-head .kicker', '.page-head h1', '.page-head p',
      'section.block > .kicker', 'section.block > h2', 'section.block > p',
      'section.block > .grid-3 > *', 'section.block > .grid-2 > *',
      'section.block > .spec',
      '.tt-wrap', '.rack', '.rack-list li', '.cgrid > *',
      '.nb .tag', '.nb h1', '.nb .sub', '.nb-page', '.nb-side',
      '.legal h2', '.legal p', '.legal li'
    ].join(',');

    var items = document.querySelectorAll(sel);
    if (!items.length) return;

    /* Anything already on screen at load stays visible — no fade-in flash
       on the first screen, and nothing can be left hidden if the observer
       never fires. Only content below the fold is revealed on scroll. */
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var pending = 0;

    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.animationDelay = Math.min(n++, 5) * 70 + 'ms';
        en.target.classList.add('in');
        pending--;
        io.unobserve(en.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh - 40) return;
      el.setAttribute('data-reveal', '');
      pending++;
      io.observe(el);
    });

    /* Safety net: if the observer has not fired for something within 2.5 s
       (it will, but this guarantees content is never stuck invisible), show
       everything below the fold without the animation. */
    if (pending > 0) {
      window.setTimeout(function () {
        document.querySelectorAll('[data-reveal]:not(.in)').forEach(function (el) {
          el.classList.add('in');
          el.style.animation = 'none';
        });
        io.disconnect();
      }, 2500);
    }
  }

  /* --- thin scroll-progress line + header shadow on scroll --- */
  function initScrollProgress() {
    if (!document.body) return;

    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var header = document.querySelector('.site-header');
    var queued = false;

    function update() {
      queued = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      if (p < 0) p = 0; else if (p > 1) p = 1;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    }
    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  function renderNews(announcements) {
    var lists = document.querySelectorAll('[data-news-list]');
    var visible = announcements.filter(function (item) { return item.active !== false; });
    var newestFirst = visible.slice().reverse();

    lists.forEach(function (list) {
      list.textContent = '';
      if (!visible.length) {
        var empty = document.createElement('p');
        empty.className = 'news-empty';
        empty.textContent = 'There are no upcoming announcements right now.';
        list.appendChild(empty);
        return;
      }

      (list.hasAttribute('data-news-home') ? newestFirst.slice(0, 1) : newestFirst).forEach(function (item) {
        var article = document.createElement('article');
        article.className = 'news-item';
        var meta = document.createElement('div');
        meta.className = 'news-meta';
        var category = document.createElement('span');
        category.textContent = item.category || 'Academy update';
        meta.appendChild(category);
        if (item.date) {
          var date = document.createElement('span');
          date.textContent = item.date;
          meta.appendChild(date);
        }
        var title = document.createElement('h3');
        title.textContent = item.title;
        var message = document.createElement('p');
        message.textContent = item.message;
        article.append(meta, title, message);
        list.appendChild(article);
      });
    });
  }

  function loadNews() {
    if (!document.querySelector('[data-news-list]')) return;
    var settings = window.IONIQ_TEACHER_SETTINGS;
    if (!settings || !Array.isArray(settings.announcements) ||
        settings.announcements.some(function (item) {
          return !item || typeof item.title !== 'string' || !item.title.trim() ||
            typeof item.message !== 'string' || !item.message.trim() ||
            typeof item.category !== 'string' || !item.category.trim() ||
            (item.date !== undefined && typeof item.date !== 'string') ||
            (item.active !== undefined && typeof item.active !== 'boolean');
        })) {
      document.querySelectorAll('[data-news-list]').forEach(function (list) {
        list.textContent = 'The latest announcements could not be loaded. Please contact the academy for updates.';
      });
      return;
    }
    renderNews(settings.announcements);
  }

  function loadFees() {
    var list = document.querySelector('[data-fees]');
    if (!list) return;

    var settings = window.IONIQ_TEACHER_SETTINGS;
    var fees = settings && settings.fees;
    var status = document.querySelector('[data-fees-status]');
    if (!Array.isArray(fees) || fees.length !== 3 ||
        fees.some(function (item) {
          return !item || typeof item.level !== 'string' || !item.level.trim() ||
            typeof item.value !== 'string' || !item.value.trim();
        })) {
      list.textContent = '';
      if (status) status.textContent = 'Fee information is unavailable. Please contact the academy.';
      return;
    }

    list.textContent = '';
    fees.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'card';
      var heading = document.createElement('h3');
      heading.textContent = item.level;
      var value = document.createElement('p');
      value.className = 'fee-value';
      value.textContent = item.value;
      card.append(heading, value);
      list.appendChild(card);
    });
    if (status) status.textContent = '';
  }

  function loadMockRoutine() {
    var rows = document.querySelector('[data-mock-routine]');
    if (!rows) return;

    var settings = window.IONIQ_TEACHER_SETTINGS;
    var subject = rows.getAttribute('data-mock-routine');
    var routines = settings && settings.mockRoutines;
    var routine = routines && routines[subject];
    var status = document.querySelector('[data-mock-routine-status]');
    if (!Array.isArray(routine) || !routine.length ||
        routine.some(function (item) {
          return !item || ['date', 'day', 'paper', 'time'].some(function (key) {
            return typeof item[key] !== 'string' || !item[key].trim();
          });
        })) {
      rows.textContent = '';
      var errorRow = document.createElement('tr');
      var errorCell = document.createElement('td');
      errorCell.colSpan = 4;
      errorCell.textContent = 'The mock routine is unavailable. Please contact the academy.';
      errorRow.appendChild(errorCell);
      rows.appendChild(errorRow);
      if (status) status.textContent = 'Mock routine data could not be loaded.';
      return;
    }

    rows.textContent = '';
    routine.forEach(function (item) {
      var row = document.createElement('tr');
      ['date', 'day', 'paper', 'time'].forEach(function (key) {
        var cell = document.createElement('td');
        cell.textContent = item[key];
        row.appendChild(cell);
      });
      rows.appendChild(row);
    });
    if (status) status.textContent = '';
  }

  function validQuiz(questions) {
    return Array.isArray(questions) && questions.length === 10 &&
      questions.every(function (item) {
        return item && typeof item.question === 'string' && item.question.trim() &&
          Array.isArray(item.options) && item.options.length === 4 &&
          item.options.every(function (option) { return typeof option === 'string' && option.trim(); }) &&
          ['A', 'B', 'C', 'D'].indexOf(item.answer) !== -1 &&
          typeof item.explanation === 'string' && item.explanation.trim();
      });
  }

  function renderQuiz(host, subject, questions) {
    var form = document.createElement('form');
    form.className = 'quiz-form';
    form.noValidate = true;
    var fieldsets = [];

    questions.forEach(function (item, questionIndex) {
      var fieldset = document.createElement('fieldset');
      fieldset.className = 'quiz-question';
      var legend = document.createElement('legend');
      var number = document.createElement('span');
      number.className = 'quiz-number';
      number.textContent = ('0' + (questionIndex + 1)).slice(-2);
      legend.append(number, document.createTextNode(' ' + item.question));
      fieldset.appendChild(legend);

      var options = document.createElement('div');
      options.className = 'quiz-options';
      item.options.forEach(function (option, optionIndex) {
        var label = document.createElement('label');
        label.className = 'quiz-option';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'question-' + questionIndex;
        input.value = String(optionIndex);
        input.required = true;
        input.id = 'quiz-' + subject + '-' + questionIndex + '-' + optionIndex;
        var text = document.createElement('span');
        text.textContent = String.fromCharCode(65 + optionIndex) + '. ' + option;
        label.append(input, text);
        options.appendChild(label);
      });
      fieldset.appendChild(options);

      var feedback = document.createElement('p');
      feedback.className = 'quiz-feedback';
      feedback.hidden = true;
      fieldset.appendChild(feedback);
      form.appendChild(fieldset);
      fieldsets.push(fieldset);
    });

    var actions = document.createElement('div');
    actions.className = 'quiz-actions';
    var check = document.createElement('button');
    check.className = 'btn primary';
    check.type = 'submit';
    check.textContent = 'Check answers';
    var reset = document.createElement('button');
    reset.className = 'btn ghost';
    reset.type = 'reset';
    reset.textContent = 'Try again';
    actions.append(check, reset);
    form.appendChild(actions);

    var result = document.createElement('p');
    result.className = 'quiz-result';
    result.setAttribute('role', 'status');
    result.setAttribute('aria-live', 'polite');
    form.appendChild(result);

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) {
        result.textContent = 'Please answer all 10 questions before checking.';
        return;
      }

      var score = 0;
      fieldsets.forEach(function (fieldset, questionIndex) {
        var item = questions[questionIndex];
        var answerIndex = ['A', 'B', 'C', 'D'].indexOf(item.answer);
        var selected = Number(fieldset.querySelector('input:checked').value);
        var correct = selected === answerIndex;
        var feedback = fieldset.querySelector('.quiz-feedback');
        if (correct) score++;
        fieldset.classList.toggle('is-correct', correct);
        fieldset.classList.toggle('is-incorrect', !correct);
        feedback.textContent = correct
          ? 'Correct. ' + item.explanation
          : 'Not quite. The correct answer is ' + item.options[answerIndex] + '. ' + item.explanation;
        feedback.hidden = false;
      });
      result.textContent = 'Your score: ' + score + ' / ' + questions.length + '. Review the explanations below.';
    });

    form.addEventListener('reset', function () {
      fieldsets.forEach(function (fieldset) {
        fieldset.classList.remove('is-correct', 'is-incorrect');
        var feedback = fieldset.querySelector('.quiz-feedback');
        feedback.textContent = '';
        feedback.hidden = true;
      });
      result.textContent = '';
    });

    host.textContent = '';
    host.appendChild(form);
  }

  function loadQuizzes() {
    document.querySelectorAll('[data-quiz-subject]').forEach(function (host) {
      var subject = host.getAttribute('data-quiz-subject');
      var settings = window.IONIQ_TEACHER_SETTINGS;
      var questions = settings && settings.quizzes && settings.quizzes[subject];
      if (!validQuiz(questions)) {
        host.textContent = 'Quiz questions could not be loaded. Please contact the academy.';
        return;
      }
      renderQuiz(host, subject, questions);
    });
  }

  function validVideos(list) {
    return Array.isArray(list) && list.length > 0 &&
      list.every(function (item) {
        return item && typeof item === 'object' &&
          typeof item.title === 'string' && item.title.trim() &&
          typeof item.src === 'string' && item.src.trim();
      });
  }

  function closeVideoModal(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  function toggleFullscreen(element) {
    var doc = document;
    var active = doc.fullscreenElement || doc.webkitFullscreenElement;
    try {
      if (active) {
        (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
      } else {
        var request = element.requestFullscreen || element.webkitRequestFullscreen;
        if (request) {
          var res = request.call(element);
          if (res && typeof res.catch === 'function') res.catch(function () {});
        }
      }
    } catch (e) {}
  }

  function openVideo(item) {
    var dialog = document.querySelector('[data-video-modal]');
    if (!dialog) return;

    var stage = dialog.querySelector('[data-video-stage]');
    var titleEl = dialog.querySelector('[data-video-title]');
    var metaEl = dialog.querySelector('[data-video-meta]');
    var fsBtn = dialog.querySelector('[data-video-fullscreen]');

    stage.textContent = '';
    var video = document.createElement('video');
    video.className = 'video-modal-el';
    video.controls = true;
    video.preload = 'auto';
    video.playsInline = true;
    video.src = item.src;
    video.setAttribute('aria-label', item.title);
    stage.appendChild(video);

    titleEl.textContent = item.title;
    metaEl.textContent = 'Chemistry' + (typeof item.duration === 'string' && item.duration.trim() ? ' · ' + item.duration : '');

    function onClose() {
      try { video.pause(); } catch (e) {}
      video.removeAttribute('src');
      try { video.load(); } catch (e) {}
      stage.textContent = '';
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(function () {});
      }
    }
    dialog.addEventListener('close', onClose, { once: true });

    if (typeof dialog.showModal === 'function') {
      try { dialog.showModal(); } catch (e) { dialog.setAttribute('open', ''); }
    } else {
      dialog.setAttribute('open', '');
    }

    var p = video.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});

    if (fsBtn) fsBtn.focus();
  }

  /* Wire the modal once: backdrop click, close button, fullscreen button. */
  function initVideoModal() {
    var dialog = document.querySelector('[data-video-modal]');
    if (!dialog) return;

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeVideoModal(dialog);
    });
    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeVideoModal(dialog);
    });

    var closeBtn = dialog.querySelector('[data-video-close]');
    if (closeBtn) closeBtn.addEventListener('click', function () { closeVideoModal(dialog); });

    var fsBtn = dialog.querySelector('[data-video-fullscreen]');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        var stage = dialog.querySelector('[data-video-stage]');
        if (stage) toggleFullscreen(stage);
      });
    }

    function syncLabel() {
      if (!fsBtn) return;
      var active = !!(document.fullscreenElement || document.webkitFullscreenElement);
      fsBtn.textContent = active ? 'Exit full screen' : 'Full screen';
    }
    document.addEventListener('fullscreenchange', syncLabel);
    document.addEventListener('webkitfullscreenchange', syncLabel);
    syncLabel();
  }

  function renderVideos(host, videos) {
    host.textContent = '';

    videos.forEach(function (item, index) {
      var card = document.createElement('article');
      card.className = 'video-card' + (index === 0 ? ' video-card--featured' : '');

      var frame = document.createElement('div');
      frame.className = 'video-frame';

      var num = document.createElement('span');
      num.className = 'video-num';
      num.textContent = ('0' + (index + 1)).slice(-2);

      var fallback = document.createElement('span');
      fallback.className = 'video-fallback';
      fallback.textContent = 'CHEMISTRY · VIDEO';

      if (typeof item.poster === 'string' && item.poster.trim()) {
        var img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = item.poster;
        img.addEventListener('error', function () { frame.classList.add('no-poster'); });
        frame.appendChild(img);
      } else {
        frame.classList.add('no-poster');
      }

      var dur = document.createElement('span');
      dur.className = 'video-dur';
      dur.textContent = typeof item.duration === 'string' && item.duration.trim() ? item.duration : 'VIDEO';

      var play = document.createElement('span');
      play.className = 'video-play';
      play.setAttribute('aria-hidden', 'true');
      play.textContent = '\u25B6';

      frame.append(num, fallback, dur, play);

      var body = document.createElement('span');
      body.className = 'video-body';
      var title = document.createElement('strong');
      title.textContent = item.title;
      var meta = document.createElement('em');
      meta.textContent = 'Chemistry' + (typeof item.duration === 'string' && item.duration.trim() ? ' · ' + item.duration : '');
      body.append(title, meta);

      card.append(frame, body);

      function play_() {
        openVideo(item);
      }

      card.addEventListener('click', function () { play_(); });
      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); play_(); }
      });
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', item.title + ' — play video');

      host.appendChild(card);
    });
  }

  function loadVideos() {
    var host = document.querySelector('[data-videos]');
    if (!host) return;
    var subject = host.getAttribute('data-videos');
    var settings = window.IONIQ_TEACHER_SETTINGS;
    var videos = settings && settings.videos && settings.videos[subject];
    if (!validVideos(videos)) {
      host.textContent = 'Videos are unavailable. Please contact the academy.';
      return;
    }
    renderVideos(host, videos);
  }

  /* The script sits at the end of <body>, so the page is parsed already. */
  initReveal();
  initScrollProgress();

  document.addEventListener('DOMContentLoaded', function () {
    syncButtons();
    loadNews();
    loadFees();
    loadMockRoutine();
    loadQuizzes();
    loadVideos();
    initVideoModal();

    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', toggleTheme);
    });
    document.querySelectorAll('[data-menu-toggle]').forEach(function (b) {
      b.addEventListener('click', toggleMenu);
    });

    // Close the menu after navigation, outside clicks, or Escape.
    document.querySelectorAll('#primary-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
    document.addEventListener('click', function (event) {
      var nav = document.getElementById('primary-nav');
      var btn = document.querySelector('[data-menu-toggle]');
      if (nav && nav.classList.contains('open') &&
          !nav.contains(event.target) && btn && !btn.contains(event.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', function (event) {
      var nav = document.getElementById('primary-nav');
      if (event.key === 'Escape' && nav && nav.classList.contains('open')) {
        setMenuOpen(false);
        document.querySelector('[data-menu-toggle]').focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 901px)').matches) setMenuOpen(false);
    });

    // courses page: level tabs (phone only)
    var tabs = document.querySelectorAll('.c-tab');
    if (tabs.length) {
      var blocks = document.querySelectorAll('.block[id^="sec-"]');
      var showTab = function (id) {
        tabs.forEach(function (t) {
          var on = t.getAttribute('data-tab') === id;
          t.classList.toggle('on', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        blocks.forEach(function (b) {
          b.classList.toggle('current', b.id === id);
        });
      };
      var setTabbed = function () {
        var on = window.matchMedia('(max-width: 640px)').matches;
        document.body.classList.toggle('courses-tabbed', on);
        if (on && !document.querySelector('.c-tab.on')) showTab('sec-o');
      };
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          showTab(t.getAttribute('data-tab'));
        });
      });
      if (blocks.length) showTab('sec-o');
      setTabbed();
      window.addEventListener('resize', setTabbed, { passive: true });
    }

    // current year in the footer
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    // About page photo: hide the <img> if the file is missing, so the placeholder text shows
    document.querySelectorAll('img[data-photo]').forEach(function (img) {
      var hide = function () { img.style.display = 'none'; };
      if (img.complete && img.naturalWidth === 0) hide();
      img.addEventListener('error', hide);
    });

    // results page: fill the test tubes
    var rack = document.getElementById('rack');
    if (rack) {
      var fill = function () {
        rack.querySelectorAll('.station').forEach(function (st) {
          var liq = st.querySelector('.liq');
          if (liq) liq.style.height = (st.getAttribute('data-fill') || 0) + '%';
        });
      };
      // fill now — a tube must never sit empty; the observer below is a
      // second pass for browsers that paint late.
      fill();
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { fill(); io.disconnect(); }
          });
        }, { threshold: 0.1 });
        io.observe(rack);
      }
    }
  });
})();
