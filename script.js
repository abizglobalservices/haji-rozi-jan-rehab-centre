(function () {
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();
  window.addEventListener("load", function () {
    setTimeout(function () { document.getElementById("preloader").classList.add("done"); }, 200);
  });
  setTimeout(function () { document.getElementById("preloader").classList.add("done"); }, 1100);

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  document.querySelectorAll(".count").forEach(function (el) {
    var to = Number(el.getAttribute("data-to"));
    var done = false;
    function run() {
      if (done) return; done = true;
      var start = null;
      function tick(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / 900, 1);
        el.textContent = Math.round(to * p);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { run(); cio.disconnect(); } });
      }, { threshold: 0.4 });
      cio.observe(el);
    } else { run(); }
  });

  var colL = document.querySelector(".col-left");
  var colR = document.querySelector(".col-right");
  var how = document.querySelector(".how");
  function parallax() {
    if (window.innerWidth <= 820 || !how) return;
    var r = how.getBoundingClientRect();
    var p = Math.max(-1, Math.min(1, (window.innerHeight / 2 - (r.top + r.height / 2)) / r.height));
    colL.style.transform = "translateY(" + (p * -26) + "px)";
    colR.style.transform = "translateY(" + (p * 26) + "px)";
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(parallax); }, { passive: true });
  parallax();

  var approach = [
    { t: "Assessment First", b: "No plan before assessment. Dr. Gulab Shah understands the full situation first, then prepares and explains the treatment plan.", pills: ["Doctor Led", "Clear Explanation"], icon: "\u{1FA7A}", bg: "linear-gradient(160deg,#bfe6cc,#0b6b2f)" },
    { t: "Family Involvement", b: "Parents, spouses and family members are guided from the first call, through treatment, to aftercare at home.", pills: ["Family Guidance", "Home Support"], icon: "\u{1F91D}", bg: "linear-gradient(160deg,#fff0bd,#f4ba02)" },
    { t: "Safe and Private Space", b: "The first conversation is confidential. Share only what you are comfortable sharing, and ask anything before deciding.", pills: ["Privacy", "Dignity"], icon: "\u{1F512}", bg: "linear-gradient(160deg,#cfe7fa,#1663c7)" },
    { t: "Structured Daily Care", b: "Care continues with structured support and counselling, with the family kept informed and involved at every step.", pills: ["Structured Care", "Counselling"], icon: "\u{1F331}", bg: "linear-gradient(160deg,#e6dcff,#7c4dff)" },
    { t: "Aftercare Guidance", b: "After the main treatment phase, follow-up guidance helps the patient stay on track and the family know what to watch for.", pills: ["Follow-up", "Aftercare"], icon: "\u2600", bg: "linear-gradient(160deg,#bfe6cc,#1663c7)" }
  ];
  var apTitle = document.getElementById("apTitle");
  var apBody = document.getElementById("apBody");
  var apPills = document.getElementById("apPills");
  var apArt = document.getElementById("apArt");
  var apIcon = document.getElementById("apIcon");
  var apDots = document.getElementById("apDots");
  var apIndex = 0, apTimer = null;
  approach.forEach(function (_, i) {
    var d = document.createElement("button");
    d.setAttribute("aria-label", "Approach slide " + (i + 1));
    d.addEventListener("click", function () { showApproach(i); restartApproach(); });
    apDots.appendChild(d);
  });
  function showApproach(i) {
    apIndex = (i + approach.length) % approach.length;
    var s = approach[apIndex];
    apTitle.textContent = s.t;
    apBody.textContent = s.b;
    apPills.innerHTML = s.pills.map(function (p) { return "<span><i></i>" + p + "</span>"; }).join("");
    apIcon.textContent = s.icon;
    apArt.style.background = s.bg;
    apDots.querySelectorAll("button").forEach(function (d, j) {
      d.classList.toggle("active", j === apIndex);
    });
  }
  function restartApproach() {
    clearInterval(apTimer);
    apTimer = setInterval(function () { showApproach(apIndex + 1); }, 4200);
  }
  showApproach(0); restartApproach();

  var stories = [
    { q: "\"What if he refuses to come? We do not know how to start this conversation at home.\"", n: "Family Guidance", r: "Call first, even before he agrees", icon: "\u{1F91D}", bg: "linear-gradient(160deg,#fff0bd,#f4ba02)" },
    { q: "\"What will happen at assessment, and who will explain the treatment plan to us?\"", n: "Doctor Assessment", r: "Dr. Gulab Shah explains the plan", icon: "\u{1FA7A}", bg: "linear-gradient(160deg,#bfe6cc,#0b6b2f)" },
    { q: "\"What are the fees, and when will we know the full cost before admission?\"", n: "Fee Clarity", r: "Explained after assessment, before admission", icon: "\u{1F4CB}", bg: "linear-gradient(160deg,#cfe7fa,#1663c7)" },
    { q: "\"After treatment ends, how do we support recovery at home every day?\"", n: "Aftercare Guidance", r: "Follow-up support for the family", icon: "\u{1F331}", bg: "linear-gradient(160deg,#e6dcff,#7c4dff)" }
  ];
  var stQ = document.getElementById("storyQuote");
  var stN = document.getElementById("storyName");
  var stR = document.getElementById("storyRole");
  var stArt = document.getElementById("storyArt");
  var stIcon = document.getElementById("storyIcon");
  var stIndex = 0, stTimer = null;
  function showStory(i) {
    stIndex = (i + stories.length) % stories.length;
    var s = stories[stIndex];
    stQ.textContent = s.q; stN.textContent = s.n; stR.textContent = s.r;
    stIcon.textContent = s.icon; stArt.style.background = s.bg;
  }
  function restartStory() {
    clearInterval(stTimer);
    stTimer = setInterval(function () { showStory(stIndex + 1); }, 5200);
  }
  document.getElementById("storyPrev").addEventListener("click", function () { showStory(stIndex - 1); restartStory(); });
  document.getElementById("storyNext").addEventListener("click", function () { showStory(stIndex + 1); restartStory(); });
  showStory(0); restartStory();

  var panel = document.getElementById("videoPanel");
  var vBtn = document.getElementById("videoBtn");
  vBtn.addEventListener("click", function () {
    var paused = panel.classList.toggle("paused");
    vBtn.innerHTML = paused ? "&#9654;" : "&#10073;&#10073;";
    vBtn.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
  });
})();
