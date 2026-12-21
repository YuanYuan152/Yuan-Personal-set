"use strict";

(function () {
  var KEY = "he-yuanyuan-lang";
  var mq = window.matchMedia("(max-width: 800px)");
  var openCards = { work: {}, education: {}, internships: {} };
  var lang = "zh";

  var header = document.querySelector(".site-header");
  var panel = document.getElementById("nav-panel");
  var menuToggle = document.getElementById("menu-toggle");
  var menuLabel = document.querySelector(".menu-label");
  var langStatus = document.getElementById("lang-status");

  function readLang() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (err) {
      /* private mode and blocked storage keep the default */
    }
    return "zh";
  }

  function saveLang(next) {
    try {
      localStorage.setItem(KEY, next);
    } catch (err) {
      /* the toggle still works for this visit */
    }
  }

  function dict() {
    return window.SITE[lang] || window.SITE.zh;
  }

  function lookup(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, obj);
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function text(value, fallback) {
    if (value == null || String(value).trim() === "") return fallback;
    return String(value);
  }

  function linkFor(value) {
    var v = String(value).trim();
    if (/^https?:\/\//i.test(v)) return v;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "mailto:" + v;
    return "";
  }

  function svgChevron() {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("class", "chevron");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M5 7.5 L10 12.5 L15 7.5");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.5");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function appendFact(dl, label, value) {
    var dt = document.createElement("dt");
    dt.textContent = label;
    var dd = document.createElement("dd");
    dd.textContent = value;
    dl.appendChild(dt);
    dl.appendChild(dd);
  }

  function menuIsOpen() {
    return document.body.classList.contains("nav-open");
  }

  function syncMenu() {
    var mobile = mq.matches;
    var open = menuIsOpen();
    if (!mobile && open) {
      document.body.classList.remove("nav-open");
      open = false;
    }
    var closedOffscreen = mobile && !open;
    if ("inert" in panel) panel.inert = closedOffscreen;
    panel.setAttribute("aria-hidden", closedOffscreen ? "true" : "false");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    var copy = dict();
    menuLabel.textContent = open ? copy.ui.close : copy.ui.menu;
  }

  function closeMenu(options) {
    if (!menuIsOpen()) {
      syncMenu();
      return;
    }
    if (options && options.focusToggle) menuToggle.focus();
    document.body.classList.remove("nav-open");
    syncMenu();
  }

  function openMenu() {
    document.body.classList.add("nav-open");
    syncMenu();
  }

  function renderFacts(facts) {
    var dl = document.getElementById("hero-facts");
    dl.replaceChildren();
    facts.forEach(function (fact) {
      appendFact(dl, fact.label, fact.value);
    });
  }

  function appendLabeledText(parent, label, value) {
    if (!value) return;
    var dl = document.createElement("dl");
    dl.className = "card-facts";
    appendFact(dl, label, value);
    parent.appendChild(dl);
  }

  function appendPoints(parent, label, points) {
    if (!points || !points.length) return;
    var listEl = document.createElement("ul");
    listEl.className = "card-points";
    points.forEach(function (point) {
      var li = document.createElement("li");
      li.textContent = text(point, "");
      if (li.textContent) listEl.appendChild(li);
    });
    if (!listEl.childNodes.length) return;
    if (label) {
      var heading = document.createElement("p");
      heading.className = "card-points-label";
      heading.textContent = label;
      parent.appendChild(heading);
    }
    parent.appendChild(listEl);
  }

  function renderAbout(paragraphs) {
    var box = document.getElementById("about-copy");
    box.replaceChildren();
    (paragraphs || []).forEach(function (paragraph) {
      var p = document.createElement("p");
      p.textContent = paragraph;
      box.appendChild(p);
    });
  }

  function renderCards(group, items, credentialLabel, highlightLabel) {
    var copy = dict();
    var list = document.getElementById(group + "-list");
    if (!openCards[group]) openCards[group] = {};
    var active = document.activeElement;
    var restoreIndex = null;
    if (active && active.getAttribute("data-card-group") === group) {
      restoreIndex = active.getAttribute("data-card-index");
    }
    list.replaceChildren();

    if (!items || !items.length) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = copy.ui.empty;
      list.appendChild(empty);
      return;
    }

    items.forEach(function (item, index) {
      var isOpen = !!openCards[group][index];
      var article = document.createElement("article");
      article.className = "card" + (isOpen ? " is-open" : "");

      var heading = document.createElement("h3");
      heading.className = "card-heading";
      heading.id = group + "-heading-" + index;

      var button = document.createElement("button");
      button.type = "button";
      button.className = "card-toggle";
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
      button.setAttribute("aria-controls", group + "-panel-" + index);
      button.setAttribute("data-card-group", group);
      button.setAttribute("data-card-index", String(index));

      var indexEl = document.createElement("span");
      indexEl.className = "card-index";
      indexEl.textContent = String(index + 1).padStart(2, "0");

      var main = document.createElement("span");
      main.className = "card-main";
      var org = document.createElement("span");
      org.className = "card-org";
      org.textContent = text(item.org, copy.ui.empty);
      var action = document.createElement("span");
      action.className = "card-action";
      action.textContent = isOpen ? copy.ui.collapse : copy.ui.expand;
      main.append(org);
      if (item.unit) {
        var unit = document.createElement("span");
        unit.className = "card-unit";
        unit.textContent = item.unit;
        main.append(unit);
      }
      main.append(action);

      var time = document.createElement("span");
      time.className = "card-time";
      time.textContent = text(item.time, copy.ui.empty);

      var panelEl = document.createElement("div");
      button.append(indexEl, main, time, svgChevron());
      button.addEventListener("click", function () {
        var nowOpen = !article.classList.contains("is-open");
        article.classList.toggle("is-open", nowOpen);
        openCards[group][index] = nowOpen;
        button.setAttribute("aria-expanded", nowOpen ? "true" : "false");
        panelEl.setAttribute("aria-hidden", nowOpen ? "false" : "true");
        action.textContent = nowOpen ? dict().ui.collapse : dict().ui.expand;
      });

      heading.appendChild(button);
      panelEl.className = "card-panel";
      panelEl.id = group + "-panel-" + index;
      panelEl.setAttribute("role", "region");
      panelEl.setAttribute("aria-labelledby", heading.id);
      panelEl.setAttribute("aria-hidden", isOpen ? "false" : "true");

      var inner = document.createElement("div");
      inner.className = "card-panel-inner";
      var body = document.createElement("div");
      body.className = "card-body";

      if (item.image) {
        var figure = document.createElement("figure");
        figure.className = "card-photo";
        var img = document.createElement("img");
        img.src = item.image;
        img.alt = text(item.imageAlt, item.org || "");
        img.loading = "lazy";
        img.decoding = "async";
        figure.appendChild(img);
        body.appendChild(figure);
      }

      if (item.detail) {
        if (item.summary) {
          var intro = document.createElement("p");
          intro.className = "project-summary";
          intro.textContent = item.summary;
          body.appendChild(intro);
        }
        appendLabeledText(body, copy.fields.role, item.detail.role);
        appendLabeledText(body, copy.fields.place, item.detail.place);
        appendLabeledText(body, copy.fields.stack, item.detail.stack);
        appendPoints(body, copy.fields.did, item.detail.did);
        appendPoints(body, copy.fields.learned, item.detail.learned);
      } else {
        var facts = document.createElement("dl");
        facts.className = "card-facts";
        appendFact(facts, credentialLabel, text(item.credential, copy.ui.empty));
        appendFact(facts, copy.fields.place, text(item.place, copy.ui.empty));
        appendFact(facts, copy.fields.summary, text(item.summary, copy.ui.empty));
        body.appendChild(facts);
        appendPoints(body, highlightLabel || copy.fields.highlights, item.highlights);
        appendPoints(body, copy.fields.plans, item.plans);
      }

      (item.projects || []).forEach(function (project) {
        var block = document.createElement("section");
        block.className = "project";
        var name = document.createElement("h4");
        name.className = "project-name";
        name.textContent = text(project.name, copy.ui.empty);
        block.appendChild(name);
        if (project.scope) {
          var scope = document.createElement("p");
          scope.className = "project-scope";
          scope.textContent = project.scope;
          block.appendChild(scope);
        }
        if (project.summary) {
          var summary = document.createElement("p");
          summary.className = "project-summary";
          summary.textContent = project.summary;
          block.appendChild(summary);
        }
        appendPoints(block, "", project.points);
        body.appendChild(block);
      });
      inner.appendChild(body);
      panelEl.appendChild(inner);
      article.append(heading, panelEl);
      list.appendChild(article);
    });

    if (restoreIndex != null) {
      var again = list.querySelector('[data-card-index="' + restoreIndex + '"]');
      if (again) again.focus();
    }
  }

  function renderChannels(channels) {
    var list = document.getElementById("contact-channels");
    list.replaceChildren();
    channels.forEach(function (channel) {
      var li = document.createElement("li");
      var label = document.createElement("span");
      label.className = "channel-label";
      label.textContent = channel.label;
      var value = document.createElement("span");
      value.className = "channel-value";
      var href = linkFor(channel.value);
      if (href) {
        var a = document.createElement("a");
        a.href = href;
        a.textContent = channel.value;
        value.appendChild(a);
      } else {
        value.textContent = channel.value;
      }
      li.append(label, value);
      list.appendChild(li);
    });
  }

  function scrollAlbum(track, direction) {
    var slide = track.querySelector(".life-slide");
    if (!slide) return;
    var amount = slide.getBoundingClientRect().width + 12;
    track.scrollBy({
      left: direction * amount,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function syncAlbumControls(track, prevBtn, nextBtn) {
    var max = Math.max(0, track.scrollWidth - track.clientWidth - 1);
    var atStart = track.scrollLeft <= 1;
    var atEnd = track.scrollLeft >= max;
    prevBtn.disabled = atStart;
    nextBtn.disabled = atEnd;
  }

  function renderLife(life) {
    var root = document.getElementById("life-albums");
    if (!root) return;
    root.replaceChildren();
    var albums = life.albums || [];
    if (!albums.length) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = dict().ui.empty;
      root.appendChild(empty);
      return;
    }

    albums.forEach(function (album, albumIndex) {
      var block = document.createElement("article");
      block.className = "life-album";

      var head = document.createElement("div");
      head.className = "life-album-head";

      var title = document.createElement("h3");
      title.className = "life-album-title";
      title.id = "life-album-" + album.id;
      title.textContent = album.title;

      var controls = document.createElement("div");
      controls.className = "life-album-controls";

      var prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "life-nav";
      prevBtn.setAttribute("aria-label", life.prev);
      prevBtn.textContent = "‹";

      var nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "life-nav";
      nextBtn.setAttribute("aria-label", life.next);
      nextBtn.textContent = "›";

      controls.append(prevBtn, nextBtn);
      head.append(title, controls);

      var track = document.createElement("div");
      track.className = "life-track";
      track.setAttribute("tabindex", "0");
      track.setAttribute("role", "region");
      track.setAttribute("aria-labelledby", title.id);
      track.setAttribute("aria-roledescription", "carousel");

      (album.images || []).forEach(function (src, imageIndex) {
        var figure = document.createElement("figure");
        figure.className = "life-slide";
        var img = document.createElement("img");
        img.src = src;
        img.alt = album.title + " " + String(imageIndex + 1);
        img.loading = albumIndex === 0 && imageIndex < 2 ? "eager" : "lazy";
        img.decoding = "async";
        figure.appendChild(img);
        track.appendChild(figure);
      });

      prevBtn.addEventListener("click", function () {
        scrollAlbum(track, -1);
      });
      nextBtn.addEventListener("click", function () {
        scrollAlbum(track, 1);
      });
      track.addEventListener("scroll", function () {
        syncAlbumControls(track, prevBtn, nextBtn);
      }, { passive: true });

      block.append(head, track);
      root.appendChild(block);
      syncAlbumControls(track, prevBtn, nextBtn);
    });
  }

  function apply(announce) {
    var copy = dict();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = copy.meta.title;

    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", copy.meta.description);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", copy.meta.title);
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", copy.meta.description);
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "zh" ? "zh_CN" : "en_US");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = lookup(copy, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelector(".nav").setAttribute("aria-label", copy.ui.navLabel);
    document.querySelector(".lang").setAttribute("aria-label", copy.ui.langLabel);
    document.querySelectorAll("[data-lang-option]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang-option") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-active", on);
    });
    document.querySelector('[data-lang-option="zh"]').textContent = copy.ui.langZh;
    document.querySelector('[data-lang-option="en"]').textContent = copy.ui.langEn;

    renderFacts(copy.hero.facts);
    renderAbout(copy.about.paragraphs);
    renderCards("work", copy.work.items, copy.fields.role, copy.fields.gains);
    renderCards("education", copy.education.items, copy.fields.degree, copy.fields.highlights);
    renderCards("internships", copy.internships.items, copy.fields.role, copy.fields.highlights);
    renderLife(copy.life);
    renderChannels(copy.contact.channels);
    syncMenu();

    if (announce && langStatus) langStatus.textContent = copy.meta.langStatus;
  }

  function scrollToTop(event) {
    event.preventDefault();
    closeMenu();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  menuToggle.addEventListener("click", function () {
    if (menuIsOpen()) closeMenu();
    else openMenu();
  });

  document.querySelectorAll(".nav-list a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener("click", scrollToTop);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu({ focusToggle: true });
  });

  document.addEventListener("click", function (event) {
    if (!menuIsOpen()) return;
    if (!header.contains(event.target)) closeMenu();
  });

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", syncMenu);
  } else if (typeof mq.addListener === "function") {
    mq.addListener(syncMenu);
  }

  document.querySelectorAll("[data-lang-option]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang-option");
      if (next === lang) return;
      lang = next;
      saveLang(next);
      apply(true);
    });
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-list a"));
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          var matched = id && navLinks.some(function (link) {
            return link.getAttribute("href") === "#" + id;
          });
          navLinks.forEach(function (link) {
            var on = matched && link.getAttribute("href") === "#" + id;
            if (on) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  lang = readLang();
  apply(false);
  document.body.classList.add("is-ready");
})();
