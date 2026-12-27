/**
 * profile.js — the public profile, /<handle>.
 *
 * Reads the handle from the address, asks the account API for what that
 * learner made public (a name, their courses, which days hold saved work) and
 * lays it against the catalog. Nothing here is private: the API sends no
 * email and no answers. A handle that is unknown or switched off is a plain
 * "not found".
 */
(function () {
  "use strict";

  var root = document.getElementById("profile-root");
  if (!root) return;

  function handle() {
    var m = location.pathname.match(/^\/([a-z0-9][a-z0-9-]{1,28}[a-z0-9])\/?$/);
    if (m) return m[1];
    // Local development has no edge rule: /profile/view.html?h=<handle>
    var q = new URLSearchParams(location.search).get("h");
    return q && /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(q) ? q : null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function set(sel, text) {
    var n = document.querySelector(sel);
    if (n) n.textContent = text;
  }

  // How far through the degree, by days of finished work: the page takes the
  // level's colours. The same steps are in the app (Level in Models.swift);
  // change both together.
  var DEGREE_DAYS = 660;
  var LEVELS = [
    { n: 1, name: "Begun", from: 0, dark: "#101C2C", light: "#1A3552" },
    { n: 2, name: "One Course", from: 15, dark: "#173B57", light: "#2B6490" },
    { n: 3, name: "One Semester", from: 75, dark: "#153B2C", light: "#2A6A4F" },
    { n: 4, name: "Year One", from: 165, dark: "#4A1A26", light: "#7C3040" },
    { n: 5, name: "The Foundation", from: 330, dark: "#33244D", light: "#5A4283" },
    { n: 6, name: "Year Three", from: 495, dark: "#4F3512", light: "#86602A" },
    { n: 7, name: "The Degree", from: DEGREE_DAYS, dark: "#8A6A1F", light: "#C9A548" },
  ];
  function levelAt(days) {
    var at = LEVELS[0];
    LEVELS.forEach(function (l) { if (days >= l.from) at = l; });
    return at;
  }

  var ROLES = { visitor: "Learner", student: "Student", fellow: "Fellow", professor: "Professor" };

  function monthYear(iso) {
    var d = iso ? new Date(iso) : null;
    if (!d || isNaN(d)) return "";
    return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }

  function missing() {
    document.title = "Not found — SDIT";
    set("[data-profile-name]", "No profile here.");
    set("[data-profile-meta]", "This address is not in use, or its owner keeps it private.");
    root.textContent = "";
    var p = el("p", "profile-empty");
    var a = el("a", null, "See the curriculum");
    a.href = "/";
    p.appendChild(a);
    root.appendChild(p);
  }

  /** "/courses/HUM-101/day-01" → ["HUM-101", 1] */
  function parse(lesson) {
    var m = String(lesson || "").match(/\/courses\/([A-Z]+-\d+)\/day-(\d{2})(?:\.html)?$/);
    return m ? [m[1], parseInt(m[2], 10)] : null;
  }

  function show(p, catalog) {
    var courses = (catalog && catalog.courses) || {};
    var name = p.name || p.handle;
    document.title = name + " — SDIT";
    set("[data-profile-name]", name);

    // Days done per course. The API lists days most recently worked first and
    // sends no dates, so a course's place in that list is how recent it is.
    var done = {}, recency = {}, total = 0;
    (p.lessons || []).forEach(function (row, i) {
      var at = parse(row.lesson);
      if (!at) return;
      done[at[0]] = done[at[0]] || {};
      if (!done[at[0]][at[1]]) { done[at[0]][at[1]] = true; total += 1; }
      if (recency[at[0]] === undefined) recency[at[0]] = i;
    });

    var ids = (p.courses || []).slice();
    Object.keys(done).forEach(function (id) { if (ids.indexOf(id) === -1) ids.push(id); });
    ids = ids.filter(function (id) { return courses[id]; });
    // Courses with work first, most recent first; then the rest by code.
    ids.sort(function (a, b) {
      var ra = recency[a] === undefined ? Infinity : recency[a];
      var rb = recency[b] === undefined ? Infinity : recency[b];
      return ra === rb ? (a < b ? -1 : 1) : ra - rb;
    });

    var finished = ids.filter(function (id) {
      return Object.keys(done[id] || {}).length >= Math.max(courses[id].plannedDays || 15, 1);
    }).length;
    var level = levelAt(total);
    var complete = level.n === LEVELS.length;
    var header = document.querySelector(".profile-page .page-header");
    if (header) {
      header.style.background = "linear-gradient(100deg, " + level.dark + ", " + level.light + ")";
      header.classList.toggle("is-complete", complete);
    }
    set("[data-profile-eyebrow]", (ROLES[p.role] || "Learner") + " · Level " + level.n + " · " + level.name);

    var since = monthYear(p.since);
    var bits = [];
    if (since) bits.push("learning since " + since);
    bits.push(complete ? "the degree, complete" : total + " of " + DEGREE_DAYS + " days");
    bits.push(ids.length + (ids.length === 1 ? " course" : " courses"));
    if (finished) bits.push(finished + " finished");
    set("[data-profile-meta]", bits.join(" · "));

    root.textContent = "";
    if (!ids.length) {
      root.appendChild(el("p", "profile-empty", name + " has not started a course yet."));
    } else {
      var list = el("ul", "profile-courses");
      ids.forEach(function (id) {
        var c = courses[id];
        var planned = Math.max(c.plannedDays || 15, 1);
        var n = Object.keys(done[id] || {}).length;
        var li = el("li", "profile-course");
        var a = el("a", "profile-course__name", c.name || id);
        a.href = "/courses/" + id + "/";
        var head = el("div", "profile-course__head");
        head.appendChild(el("span", "profile-course__code", c.code || id));
        head.appendChild(a);
        li.appendChild(head);
        var bar = el("div", "profile-bar");
        bar.setAttribute("role", "img");
        bar.setAttribute("aria-label", n + " of " + planned + " days done");
        for (var d = 1; d <= planned; d++) {
          bar.appendChild(el("span", done[id] && done[id][d] ? "is-done" : null));
        }
        li.appendChild(bar);
        li.appendChild(el("p", "profile-course__count", n + " of " + planned + " days"));
        list.appendChild(li);
      });
      root.appendChild(list);
    }

    if (p.portfolio) {
      var more = el("p", "profile-more");
      var link = el("a", null, "Read " + name + "’s published Portfolio →");
      link.href = "/portfolio/" + p.handle + "/";
      more.appendChild(link);
      root.appendChild(more);
    }
    root.appendChild(el("p", "profile-note",
      "This page shows which days hold finished work. What was written stays private unless its author publishes a Portfolio."));
  }

  function json(url) {
    return fetch(url).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); });
  }

  function load() {
    var h = handle();
    if (!h) return missing();
    var api = (window.SDIT_ACCOUNT_API || "/api").replace(/\/+$/, "");
    Promise.all([
      json(api + "/profile/" + encodeURIComponent(h)),
      json("/assets/catalog.json").catch(function () { return { courses: {} }; }),
    ]).then(function (r) { show(r[0], r[1]); }, missing);
  }

  // The header partial sets the API's address; give it a moment to arrive.
  var tries = 0;
  (function wait() {
    if (window.SDIT_ACCOUNT_API || tries++ > 30) return load();
    setTimeout(wait, 100);
  })();
})();
