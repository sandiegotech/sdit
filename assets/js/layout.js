/**
 * layout.js — page chrome for the SDIT curriculum site.
 *
 * - Highlights the active masthead nav item.
 * - Course day pages (/courses/CODE/day-NN.html): wraps content in the
 *   lesson shell (topbar, day rail, sectioned content, resource cards).
 * - Course overview pages (/courses/CODE/): code badge eyebrow and
 *   sectioned content cards.
 */
(function () {
  if (window.__sditLayoutReady) {
    return;
  }
  window.__sditLayoutReady = true;

  var SDIT = window.SDIT;
  var resolveSitePath = SDIT.resolvePath;
  var pad = SDIT.pad;

  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (typeof text === "string") {
      element.textContent = text;
    }
    return element;
  }

  function currentPath() {
    const rawPath = window.location.pathname || "/";
    const path =
      typeof window.__sditStripBasePath === "function"
        ? window.__sditStripBasePath(rawPath)
        : rawPath;
    return path === "/" ? "/index.html" : path;
  }

  /* ── Masthead nav ─────────────────────────────────────────── */

  function updateActiveNav() {
    const navLinks = document.querySelectorAll(".masthead .toc a[data-nav]");
    if (!navLinks.length) {
      return;
    }

    const path = currentPath();
    let current = "home";

    if (path.indexOf("/curriculum/schedule") !== -1 || path.indexOf("/curriculum/day-by-day") !== -1) {
      current = "schedule";
    } else if (path.indexOf("/curriculum") !== -1) {
      current = "curriculum";
    } else if (
      path.indexOf("/courses") !== -1 ||
      path.indexOf("/knowledge") !== -1
    ) {
      current = "courses";
    }

    navLinks.forEach(function (link) {
      if (link.getAttribute("data-nav") === current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ── Lesson section map ───────────────────────────────────── */

  var SECTION_CLASS_MAP = {
    "session-focus": "is-focus",
    "learning-objectives": "is-objectives",
    "session-flow": "is-flow",
    "practice-blocks": "is-practice",
    "key-quote-box": "is-quote",
    "hard-problem-optional": "is-challenge",
    "notes": "is-notes"
  };

  function getSectionClass(h2) {
    var id = (h2.id || "").toLowerCase();
    if (SECTION_CLASS_MAP[id]) return SECTION_CLASS_MAP[id];
    var text = (h2.textContent || "").toLowerCase();
    if (/focus|overview/.test(text)) return "is-focus";
    if (/objective/.test(text)) return "is-objectives";
    if (/flow|session/.test(text)) return "is-flow";
    if (/practice|exercise/.test(text)) return "is-practice";
    if (/quote/.test(text)) return "is-quote";
    if (/hard|optional/.test(text)) return "is-challenge";
    if (/note/.test(text)) return "is-notes";
    return "is-default";
  }

  function wrapLessonSections(article) {
    var children = Array.from(article.children);
    var currentSection = null;

    children.forEach(function (child) {
      if (child.classList.contains("lesson-head") || child.tagName === "H1") {
        currentSection = null;
        return;
      }
      // The rules between parts and the closing card stand outside the sections.
      if (child.tagName === "HR") { child.remove(); return; }
      if (child.classList.contains("lesson-journey")) { currentSection = null; return; }
      if (child.tagName === "H2") {
        var sClass = getSectionClass(child);
        var section = createElement("section", "lesson-section " + sClass);
        article.insertBefore(section, child);
        section.appendChild(child);
        currentSection = section;
        if (sClass === "is-default") {
          currentSection = createElement("div", "lesson-section-body");
          section.appendChild(currentSection);
        }
        return;
      }
      if (currentSection) currentSection.appendChild(child);
    });

    var flowSection = article.querySelector(".lesson-section.is-flow");
    if (flowSection) wrapFlowSteps(flowSection);

    var practiceSection = article.querySelector(".lesson-section.is-practice");
    if (practiceSection) wrapPromptCards(practiceSection);

    var objSection = article.querySelector(".lesson-section.is-objectives");
    if (objSection) {
      var ul = objSection.querySelector("ul");
      if (ul) makeChecklist(ul);
    }
  }

  function wrapFlowSteps(section) {
    var children = Array.from(section.children);
    var h2 = section.querySelector("h2");
    var currentStep = null;

    children.forEach(function (child) {
      if (child === h2) return;
      if (child.tagName === "H3") {
        var text = (child.textContent || "").toLowerCase();
        var stepClass = "flow-step";
        if (/read/.test(text)) stepClass += " flow-step--read";
        else if (/watch/.test(text)) stepClass += " flow-step--watch";
        else if (/listen/.test(text)) stepClass += " flow-step--listen";
        else if (/reflect/.test(text)) stepClass += " flow-step--reflect";
        else stepClass += " flow-step--intro";
        var step = createElement("div", stepClass);
        section.insertBefore(step, child);
        step.appendChild(child);
        currentStep = step;
        return;
      }
      if (currentStep) currentStep.appendChild(child);
    });
  }

  function wrapPromptCards(section) {
    var children = Array.from(section.children);
    var h2 = section.querySelector("h2");
    var currentCard = null;

    children.forEach(function (child) {
      if (child === h2) return;
      if (child.tagName === "H3") {
        var card = createElement("div", "prompt-card");
        section.insertBefore(card, child);
        card.appendChild(child);
        currentCard = card;
        return;
      }
      if (currentCard) currentCard.appendChild(child);
    });
  }

  function makeChecklist(ul) {
    ul.classList.add("lesson-checklist");
    Array.from(ul.querySelectorAll("li")).forEach(function (li) {
      var text = li.textContent.trim();
      li.innerHTML = "";
      var label = document.createElement("label");
      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(" " + text));
      li.appendChild(label);
    });
  }

  /* ── Resource cards (Read / Watch / Listen links) ─────────── */

  function getYouTubeID(url) {
    var match = (url || "").match(/[?&]v=([^&]+)/) || (url || "").match(/youtu\.be\/([^?&]+)/);
    return match ? match[1] : null;
  }

  function buildResourceCard(title, linkText, href, parent, insertBeforeEl) {
    var ytId = getYouTubeID(href);
    var card = document.createElement("div");
    card.className = "resource-link-card" + (ytId ? " resource-link-card--video" : "");

    var icon = createElement("span", "resource-link-icon", ytId ? "▶" : "↗");
    var body = createElement("div", "resource-link-body");
    var titleEl = createElement("strong", "resource-link-title", title);
    var sub = document.createElement("a");
    sub.className = "resource-link-sub";
    sub.href = href;
    sub.target = "_blank";
    sub.rel = "noopener noreferrer";
    sub.textContent = linkText;
    body.appendChild(titleEl);
    body.appendChild(sub);
    card.appendChild(icon);
    card.appendChild(body);

    if (insertBeforeEl) {
      parent.insertBefore(card, insertBeforeEl);
    } else {
      parent.appendChild(card);
    }

    if (ytId) {
      var embedWrapper = document.createElement("div");
      embedWrapper.className = "lesson-embed";
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/" + ytId;
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
      iframe.setAttribute("loading", "lazy");
      embedWrapper.appendChild(iframe);
      card.parentNode.insertBefore(embedWrapper, card.nextSibling);
    }
  }

  function enhanceResourceLinks(article) {
    var flowSection = article.querySelector(".lesson-section.is-flow");
    if (!flowSection) return;

    // Handle <p> elements with strong + a (Read / Listen sections)
    Array.from(flowSection.querySelectorAll(".flow-step p")).forEach(function (p) {
      var strong = p.querySelector("strong");
      var link = p.querySelector("a");
      if (!strong || !link) return;
      var parent = p.parentNode;
      buildResourceCard(strong.textContent.trim(), link.textContent.trim(), link.href, parent, p);
      parent.removeChild(p);
    });

    // Handle <li> elements with strong + a (Watch sections with ul lists)
    Array.from(flowSection.querySelectorAll(".flow-step li")).forEach(function (li) {
      var p = li.querySelector("p") || li;
      var strong = p.querySelector("strong");
      var link = p.querySelector("a");
      if (!strong || !link) return;
      var ul = li.closest("ul");
      var insertParent = ul ? ul.parentNode : li.parentNode;
      var insertBefore = ul ? ul.nextSibling : li.nextSibling;
      buildResourceCard(strong.textContent.trim(), link.textContent.trim(), link.href, insertParent, insertBefore);
      li.parentNode && li.parentNode.removeChild(li);
    });

    // Clean up empty uls
    Array.from(flowSection.querySelectorAll("ul")).forEach(function (ul) {
      if (!ul.querySelector("li")) ul.parentNode && ul.parentNode.removeChild(ul);
    });
  }

  /* ── Course day pages (/courses/CODE/day-NN.html) ─────────── */

  var fetchCatalog = SDIT.getCatalog;

  function enhanceCourseLessonPage(path) {
    var courseId  = SDIT.courseOf(path);
    var dayNumber = SDIT.dayOf(path) || 0;
    if (!courseId || !dayNumber) return;

    document.body.classList.add("lesson-page");

    var main = document.querySelector("main");
    if (!main) return;

    // One reading column. The head carries where you are; the sections are
    // ruled rows, the label beside the matter, as on the course overview.
    var article = createElement("article", "lesson-content");
    Array.from(main.childNodes).forEach(function (n) { article.appendChild(n); });
    main.innerHTML = "";
    main.appendChild(article);

    var head = createElement("header", "lesson-head");
    var bar = createElement("div", "lesson-topbar");
    var where = createElement("div", "course-eyebrow");
    var badge = createElement("a", "course-code-badge", courseId);
    badge.href = resolveSitePath("/courses/" + courseId + "/");
    badge.setAttribute("aria-label", courseId + " course overview");
    where.appendChild(badge);
    var pos = createElement("span", "course-category lesson-pos", "Day " + dayNumber);
    where.appendChild(pos);
    bar.appendChild(where);
    var topNav = createElement("nav", "lesson-nav");
    topNav.setAttribute("aria-label", "Days");
    bar.appendChild(topNav);
    head.appendChild(bar);

    // "Day 01 — Title": the day is in the line above, the title stands alone.
    var h1 = article.querySelector("h1");
    if (h1) {
      var m = (h1.textContent || "").match(/^Day\s+\d+\s*[—\-]\s*(.+)$/);
      if (m) h1.textContent = m[1];
      var lede = h1.nextElementSibling;
      head.appendChild(h1);
      if (lede && lede.tagName === "P") { lede.classList.add("lesson-lede"); head.appendChild(lede); }
    }
    var strip = createElement("nav", "lesson-days");
    strip.setAttribute("aria-label", "All days in this course");
    head.appendChild(strip);
    article.insertBefore(head, article.firstChild);

    wrapLessonSections(article);
    enhanceResourceLinks(article);

    // The question to carry is the statement of the day.
    Array.from(article.querySelectorAll(".lesson-section")).forEach(function (section) {
      var h2 = section.querySelector("h2");
      if (!h2 || !/^carry the question/i.test(h2.textContent.trim())) return;
      section.classList.add("is-question");
      Array.from(section.querySelectorAll("p")).forEach(function (p) {
        var strong = p.children.length === 1 && p.children[0].tagName === "STRONG" ? p.children[0] : null;
        if (strong && p.textContent.trim() === strong.textContent.trim()) p.classList.add("lesson-question");
      });
    });

    // The head's links are driven by the catalog, so they only ever point
    // at days that actually exist — no broken links to unpublished days.
    fetchCatalog().then(function (catalog) {
      buildLessonChrome(pos, topNav, strip, catalog, courseId, dayNumber);
    });
  }

  function buildLessonChrome(pos, topNav, strip, catalog, courseId, dayNumber) {
    var course  = (catalog.courses || {})[courseId] || {};
    var days    = course.days || [];                 // published: [{n, path, title}]
    var planned = course.plannedDays || (days.length || 1);
    var pub = {};
    days.forEach(function (d) { pub[d.n] = d; });
    var plan = {};
    (course.planned || []).forEach(function (d) { plan[d.n] = d; });
    function shortDate(iso) {
      if (!iso) return "";
      var d = new Date(iso + "T12:00:00");
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    }
    var lastN = Math.max(planned, days.length ? days[days.length - 1].n : 0);

    function dayHref(n) { return resolveSitePath("/courses/" + courseId + "/day-" + pad(n) + ".html"); }

    pos.textContent = "Day " + dayNumber + " of " + planned;

    // Nearest published neighbours (skip any gaps)
    var prevN = null, nextN = null;
    for (var p = dayNumber - 1; p >= 1; p--) { if (pub[p]) { prevN = p; break; } }
    for (var x = dayNumber + 1; x <= lastN; x++) { if (pub[x]) { nextN = x; break; } }
    if (prevN) {
      var pa = createElement("a", "", "← Day " + prevN);
      pa.href = dayHref(prevN);
      topNav.appendChild(pa);
    }
    if (nextN) {
      var na = createElement("a", "", "Day " + nextN + " →");
      na.href = dayHref(nextN);
      topNav.appendChild(na);
    }

    // The days of the course in one line: published days are links, the rest
    // say when they arrive.
    for (var i = 1; i <= lastN; i++) {
      if (pub[i]) {
        var a = createElement("a", i === dayNumber ? "is-current" : "", String(i));
        a.href = dayHref(i);
        var name = "Day " + i + (pub[i].title ? " — " + pub[i].title : "");
        a.setAttribute("aria-label", name);
        a.setAttribute("title", name);
        if (i === dayNumber) a.setAttribute("aria-current", "page");
        strip.appendChild(a);
      } else {
        var s = createElement("span", "is-locked", String(i));
        var q = plan[i] || {};
        var label = "Day " + i + (q.title ? " — " + q.title : "") +
          (q.publishes ? " — publishes " + shortDate(q.publishes) : " — being written");
        s.setAttribute("aria-label", label);
        s.setAttribute("title", label);
        strip.appendChild(s);
      }
    }
  }

  function enhanceLessonPage() {
    const path = currentPath();
    if (/\/courses\/[A-Z]+-\d+\/day-\d{2}(\.html)?$/.test(path)) {
      enhanceCourseLessonPage(path);
    }
  }

  /* ── Course overview pages (/courses/CODE/) ───────────────── */

  function getCourseCodeFromPath(pathname) {
    var m = pathname.match(/\/courses\/([A-Z]+-\d+)(\/|$)/);
    return m ? m[1] : null;
  }

  function getCourseCategory(code) {
    var prefix = (code || "").split("-")[0];
    var cats = {
      "HUM": "The Canon",
      "MATH": "Mathematics & Science",
      "PHYS": "Mathematics & Science",
      "CS": "Computation",
      "RHET": "Rhetoric & Epistemics",
      "SIG": "Culture & Signal",
      "WKSP": "The Workshop",
      "ART": "Depth Studio",
      "ENGR": "Depth Studio",
      "FLD": "Field Term",
      "CAP": "Capstone"
    };
    return cats[prefix] || "Course";
  }

  function enhanceCoursePage() {
    var path = currentPath();
    if (path.indexOf("/courses/") === -1) return;
    // Allow /courses/CODE/ but exclude the top-level catalog page
    if (/^\/courses\/(index(\.html)?)?$/.test(path)) return;
    // Exclude day pages — those are handled by enhanceCourseLessonPage
    if (/\/day-\d{2}(\.html)?$/.test(path)) return;

    document.body.classList.add("course-page");

    var code = getCourseCodeFromPath(path);
    var main = document.querySelector("main");
    var h1 = main && main.querySelector("h1");
    if (!h1 || !code) return;

    // Inject eyebrow with code badge + thread
    var eyebrow = createElement("div", "course-eyebrow");
    eyebrow.appendChild(createElement("span", "course-code-badge", code));
    eyebrow.appendChild(createElement("span", "course-category", getCourseCategory(code)));
    h1.parentNode.insertBefore(eyebrow, h1);

    // Strip course code prefix from H1 if present ("CS 110 — Title" → "Title")
    var h1Text = h1.textContent || "";
    var titleMatch = h1Text.match(/^[A-Z]+[\s-]\d+\s*[—\-]\s*(.+)$/);
    if (titleMatch) h1.textContent = titleMatch[1];

    // The facts line under the title: plain text, no bold.
    var meta = h1.nextElementSibling;
    if (meta && meta.tagName === "P") meta.classList.add("course-meta");

    // The course's emblem sits beside the title on the overview (the same
    // drawing the catalog and the Portfolio use). Other course pages have none.
    if (main.querySelector("h2#overview")) {
      var head = createElement("div", "course-head");
      var headText = createElement("div", "course-head-text");
      main.insertBefore(head, eyebrow);
      headText.appendChild(eyebrow);
      headText.appendChild(h1);
      if (meta && meta.classList.contains("course-meta")) headText.appendChild(meta);
      head.appendChild(headText);
      var emblem = createElement("img", "course-head-emblem");
      emblem.setAttribute("alt", "");
      emblem.setAttribute("width", "400");
      emblem.setAttribute("height", "300");
      emblem.onerror = function () { emblem.remove(); head.classList.add("no-emblem"); };
      emblem.setAttribute("src", "/assets/emblems/" + code + ".svg");
      head.appendChild(emblem);
    }

    // Group the page by its H2s. Each group is a ruled section: the heading
    // is the label on the left, everything under it is the body on the right.
    // A trailing rule and the line after it are the page's closing note.
    var sections = {};
    var order = [];
    var current = null;
    var closing = null;
    Array.from(main.children).forEach(function (child) {
      if (child === eyebrow || child === h1 || child === meta || child.classList.contains("course-head")) return;
      if (child.tagName === "HR") {
        closing = createElement("div", "course-closing");
        main.insertBefore(closing, child);
        child.remove();
        current = null;
        return;
      }
      if (closing) { closing.appendChild(child); return; }
      if (child.tagName === "H2") {
        var section = createElement("section", "course-section");
        var body = createElement("div", "course-section-body");
        var key = child.id || "section-" + order.length;
        section.setAttribute("data-section", key);
        main.insertBefore(section, child);
        section.appendChild(child);
        section.appendChild(body);
        sections[key] = { el: section, body: body, h2: child };
        order.push(key);
        current = body;
        return;
      }
      if (current) current.appendChild(child);
    });

    var overview = sections["overview"];
    var info = sections["course-information"];
    var daily = sections["the-daily-path"];
    var made = sections["the-made-thing"];
    var outcomes = sections["learning-outcomes"];

    // Overview: the first paragraph is the lead.
    if (overview) {
      var lead = overview.body.querySelector("p");
      if (lead) lead.classList.add("course-lead");
    }

    // The daily path: one row per day in place of a heading, a line and a link.
    var firstDay = null;
    if (daily) {
      var list = createElement("ol", "course-days");
      Array.from(daily.body.querySelectorAll("h3")).forEach(function (h3) {
        var m = (h3.textContent || "").match(/^Day\s+(\d+)\s*[—\-]\s*(.+)$/);
        if (!m) return;
        var note = "", href = null;
        var next = h3.nextElementSibling;
        while (next && next.tagName === "P") {
          var after = next.nextElementSibling;
          var a = next.querySelector("a[href]");
          if (a && !href) href = a.getAttribute("href");
          else if (!note) note = next.textContent.trim();
          next.remove();
          next = after;
        }
        var li = createElement("li");
        if (h3.id) li.id = h3.id;
        var row = createElement(href ? "a" : "div", "course-day" + (href ? "" : " is-coming"));
        if (href) { row.setAttribute("href", href); if (!firstDay) firstDay = { href: href, n: m[1] }; }
        row.appendChild(createElement("span", "course-day-n", m[1]));
        var text = createElement("span", "course-day-text");
        text.appendChild(createElement("span", "course-day-title", m[2]));
        if (note) text.appendChild(createElement("span", "course-day-note", note));
        row.appendChild(text);
        if (href) row.appendChild(createElement("span", "course-day-go", "→"));
        li.appendChild(row);
        list.appendChild(li);
        h3.remove();
      });
      if (list.children.length) daily.body.appendChild(list);
    }

    // A few facts and the way in, under the title.
    var facts = [];
    if (info) {
      var rows = {};
      Array.from(info.body.querySelectorAll("table tr")).forEach(function (tr) {
        var cells = tr.querySelectorAll("td");
        if (cells.length !== 2) return;
        var label = cells[0].textContent.trim();
        rows[label] = cells[1].textContent.trim();
        if (label === "Prerequisites") rows.prereqLinks = cells[1].querySelectorAll("a").length;
      });
      var units = (rows["Units"] || "").match(/^(\d+)\s+semester units?/);
      var weeks = (rows["Units"] || "").match(/over\s+(\d+)\s+weeks/);
      var hours = 0;
      (rows["Each week"] || "").replace(/(\d+(?:\.\d+)?)\s*h\b/g, function (_, n) { hours += parseFloat(n); });
      if (units) facts.push([units[1], units[1] === "1" ? "unit" : "units"]);
      if (weeks) facts.push([weeks[1], "weeks"]);
      if (hours) facts.push([String(hours), "hours a week"]);
      // One course is named; several are counted (the syllabus lists them).
      var pre = rows["Prerequisites"];
      if (pre === "None") facts.push(["None", "prerequisites"]);
      else if (rows.prereqLinks > 1) facts.push([String(rows.prereqLinks), "prerequisites"]);
      else if (pre && pre.length <= 12) facts.push([pre, "prerequisite"]);
    }
    if (facts.length || firstDay) {
      var intro = createElement("div", "course-intro");
      if (facts.length) {
        var dl = createElement("dl", "course-facts");
        facts.forEach(function (f) {
          var item = createElement("div", "course-fact");
          item.appendChild(createElement("dd", "", f[0]));
          item.appendChild(createElement("dt", "", f[1]));
          dl.appendChild(item);
        });
        intro.appendChild(dl);
      }
      if (firstDay) {
        var begin = createElement("a", "lbtn lbtn--ink course-begin", "Begin Day " + firstDay.n + " →");
        begin.setAttribute("href", firstDay.href);
        intro.appendChild(begin);
      }
      var afterTitle = main.querySelector(".course-head") || (meta && meta.classList.contains("course-meta") ? meta : h1);
      afterTitle.parentNode.insertBefore(intro, afterTitle.nextSibling);
    }

    // The made thing: its sentence is the statement of the page.
    if (made) {
      made.el.classList.add("course-section--made");
      var statement = made.body.querySelector("p");
      if (statement) statement.classList.add("course-made-statement");
    }

    // Outcomes: the sentence first, what it maps to beneath it.
    if (outcomes) {
      Array.from(outcomes.body.querySelectorAll("ol > li")).forEach(function (li) {
        var at = -1;
        for (var i = 0; i < li.childNodes.length; i++) {
          var node = li.childNodes[i];
          if (node.nodeType === 3 && node.nodeValue.indexOf("→") !== -1) { at = i; break; }
        }
        if (at === -1) return;
        var arrow = li.childNodes[at];
        var parts = arrow.nodeValue.split("→");
        arrow.nodeValue = parts[0].replace(/\s+$/, "");
        var maps = createElement("span", "course-outcome-maps");
        if (parts[1] && parts[1].trim()) maps.appendChild(document.createTextNode(parts[1].replace(/^\s+/, "")));
        while (li.childNodes.length > at + 1) maps.appendChild(li.childNodes[at + 1]);
        li.appendChild(maps);
      });
    }

    // Reading order: what the course is, the days, what you make, what you
    // can do after, how it is judged. The catalog's own detail follows as
    // sections that open on request.
    var front = ["overview", "the-daily-path", "the-made-thing", "learning-outcomes", "how-youre-assessed"];
    var anchor = closing || null;
    if (overview) front.forEach(function (key) {
      if (sections[key]) main.insertBefore(sections[key].el, anchor);
    });
    // Only the overview has this shape; a course's other pages keep their order.
    var rest = overview ? order.filter(function (key) { return front.indexOf(key) === -1; }) : [];
    if (rest.length) {
      var syllabus = createElement("section", "course-section course-section--syllabus");
      syllabus.setAttribute("data-section", "syllabus");
      syllabus.appendChild(createElement("p", "course-section-label", "The syllabus"));
      var shelf = createElement("div", "course-section-body");
      rest.forEach(function (key) {
        var s = sections[key];
        var details = createElement("details", "course-ref");
        var summary = createElement("summary");
        summary.appendChild(s.h2);
        details.appendChild(summary);
        details.appendChild(s.body);
        shelf.appendChild(details);
        s.el.remove();
      });
      syllabus.appendChild(shelf);
      main.insertBefore(syllabus, anchor);

      // A link to something inside a closed section opens it; printing opens all.
      var openFor = function (id) {
        if (!id) return;
        var target = document.getElementById(id);
        var holder = target && target.closest ? target.closest("details.course-ref") : null;
        if (holder && !holder.open) { holder.open = true; target.scrollIntoView(); }
      };
      openFor(decodeURIComponent((window.location.hash || "").slice(1)));
      window.addEventListener("hashchange", function () {
        openFor(decodeURIComponent((window.location.hash || "").slice(1)));
      });
      window.addEventListener("beforeprint", function () {
        Array.from(shelf.querySelectorAll("details.course-ref")).forEach(function (d) { d.open = true; });
      });
    }
  }

  /* ── Boot ─────────────────────────────────────────────────── */

  function boot() {
    updateActiveNav();
    enhanceLessonPage();
    enhanceCoursePage();
    if (typeof window.__sditRewritePaths === "function") {
      window.__sditRewritePaths(document.body);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
