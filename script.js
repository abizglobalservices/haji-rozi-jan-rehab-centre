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

  document.querySelectorAll("h2").forEach(function (h) { h.classList.add("head-reveal"); });
  var revealEls = document.querySelectorAll(".reveal, .head-reveal");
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

  var stories = [
    { q: "\"What if he refuses to come? We do not know how to start this conversation at home.\"", n: "Family Guidance", r: "Call first, even before he agrees", img: "assets/family.jpg?v=14" },
    { q: "\"What will happen at assessment, and who will explain the treatment plan to us?\"", n: "Doctor Assessment", r: "Dr. Gulab Shah explains the plan", img: "assets/doctor.jpg?v=14" },
    { q: "\"What are the fees, and when will we know the full cost before admission?\"", n: "Fee Clarity", r: "Explained after assessment, before admission", img: "assets/hero.jpg?v=14" },
    { q: "\"After treatment ends, how do we support recovery at home every day?\"", n: "Aftercare Guidance", r: "Follow-up support for the family", img: "assets/garden.jpg?v=14" }
  ];
  var stQ = document.getElementById("storyQuote");
  var stN = document.getElementById("storyName");
  var stR = document.getElementById("storyRole");
  var stArt = document.getElementById("storyArt");
  var stImg = document.getElementById("storyImg");
  var stIndex = 0, stTimer = null;
  function showStory(i) {
    stIndex = (i + stories.length) % stories.length;
    var s = stories[stIndex];
    stQ.textContent = s.q; stN.textContent = s.n; stR.textContent = s.r;
    stArt.classList.add("fading");
    setTimeout(function () { stImg.src = s.img; stArt.classList.remove("fading"); }, 220);
  }
  function restartStory() { clearInterval(stTimer); }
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

  document.querySelectorAll(".footer-nav a").forEach(function (a) {
    var t = a.textContent;
    a.innerHTML = '<span class="roll"><span>' + t + '</span><span>' + t + '</span></span>';
  });
  document.querySelectorAll("h2").forEach(function (h) {
    h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(" ");
  });
  function scrubHeadings() {
    document.querySelectorAll("h2").forEach(function (h) {
      var r = h.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.55)));
      var words = h.querySelectorAll(".w");
      words.forEach(function (w, i) { w.classList.toggle("on", p >= (i + 0.5) / words.length); });
    });
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(scrubHeadings); }, { passive: true });
  scrubHeadings();
  document.querySelectorAll(".count").forEach(function (el) {
    var to = Number(el.getAttribute("data-to"));
    var digits = "";
    for (var d = 0; d <= to; d++) digits += "<span>" + d + "</span>";
    el.innerHTML = '<span class="roller">' + digits + "</span>";
    var roller = el.querySelector(".roller");
    var done = false;
    function roll() {
      if (done) return; done = true;
      requestAnimationFrame(function () { roller.style.transform = "translateY(-" + to + "em)"; });
    }
    if ("IntersectionObserver" in window) {
      var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { roll(); o.disconnect(); } }, { threshold: 0.4 });
      o.observe(el);
    } else { roll(); }
  });
  var vWord = document.querySelector(".v-word");
  var vWords = ["Umeed", "Nashay se Inkar", "Zindagi se Pyaar"];
  var vIndex = 0;
  setInterval(function () {
    if (panel.classList.contains("paused")) return;
    vIndex = (vIndex + 1) % vWords.length;
    vWord.textContent = vWords[vIndex];
  }, 3600);
})();
