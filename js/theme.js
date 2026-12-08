(function () {
  'use strict';

  var root = document.documentElement;
  var toggleBtn = document.getElementById('theme-toggle');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  var progressEl = document.getElementById('reading-progress');
  var postContent = document.getElementById('post-content');
  if (progressEl && postContent) {
    var updateProgress = function () {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressEl.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  var tocNav = document.getElementById('auto-toc');
  var tocRail = document.getElementById('post-toc-rail');
  if (tocNav && postContent) {
    var headings = postContent.querySelectorAll('h2, h3');
    if (headings.length >= 2) {
      var list = document.createElement('ul');
      list.className = 'toc-list';

      headings.forEach(function (h, idx) {
        if (!h.id) {
          h.id = 'section-' + (idx + 1);
        }
        var li = document.createElement('li');
        li.className = h.tagName === 'H3' ? 'toc-item toc-sub' : 'toc-item';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        a.className = 'toc-link';
        li.appendChild(a);
        list.appendChild(li);
      });

      tocNav.appendChild(list);

      var tocLinks = tocNav.querySelectorAll('.toc-link');
      var onScrollSpy = function () {
        var scrollPos = (window.scrollY || document.documentElement.scrollTop) + 120;
        var activeIdx = 0;
        headings.forEach(function (h, i) {
          if (h.offsetTop <= scrollPos) {
            activeIdx = i;
          }
        });
        tocLinks.forEach(function (link, i) {
          link.classList.toggle('is-active', i === activeIdx);
        });
      };
      window.addEventListener('scroll', onScrollSpy, { passive: true });
      onScrollSpy();
    } else if (tocRail) {
      tocRail.style.display = 'none';
    }
  }

  document.querySelectorAll('pre').forEach(function (pre) {
    if (pre.parentElement && pre.parentElement.classList.contains('code-wrapper')) return;
    var wrapper = document.createElement('div');
    wrapper.className = 'code-wrapper';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-code-btn';
    btn.textContent = '复制';
    btn.addEventListener('click', function () {
      var text = pre.innerText || pre.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = '已复制';
          btn.classList.add('copied');
          setTimeout(function () {
            btn.textContent = '复制';
            btn.classList.remove('copied');
          }, 1800);
        });
      }
    });
    wrapper.appendChild(btn);
  });

  var searchInput = document.getElementById('search-input');
  if (searchInput) {
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== searchInput &&
          !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.blur();
      }
    });
  }
})();
