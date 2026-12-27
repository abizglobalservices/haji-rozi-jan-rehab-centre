(function () {
  "use strict";
  var yr=document.getElementById("year"); if(yr) yr.textContent=new Date().getFullYear();
  window.addEventListener("load", function () {
    setTimeout(function () { (function(){var pl=document.getElementById("preloader"); if(pl) pl.classList.add("done");})(); }, 200);
  });
  setTimeout(function () { (function(){var pl=document.getElementById("preloader"); if(pl) pl.classList.add("done");})(); }, 1100);

  var burger = document.getElementById("burger") || document.querySelector(".burger");
  var nav = document.getElementById("nav") || document.querySelector("nav");
  if(burger && nav) burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  if(nav) nav.querySelectorAll("a").forEach(function (a) {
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

  var panel = document.getElementById("videoPanel");
  var vBtn = document.getElementById("videoBtn");
  if(vBtn && panel) vBtn.addEventListener("click", function () {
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
    var running = false;
    function animateCount() {
      if (running) return; running = true;
      var start = null, dur = 1800;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * to);
        el.style.transform = "translateY(" + ((1 - eased) * 14) + "px) scale(" + (0.92 + eased * 0.08) + ")";
        if (p < 1) requestAnimationFrame(step);
        else { el.textContent = to; el.style.transform = ""; running = false; }
      }
      el.textContent = "0";
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) animateCount(); }, { threshold: 0.4 });
      o.observe(el);
    } else { animateCount(); }
  });
  var vWord = document.querySelector(".v-word");
  var vWords = ["Umeed", "Nashay se Inkar", "Zindagi se Pyaar"];
  var vIndex = 0;
  if(panel && vWord) setInterval(function () {
    if (panel.classList.contains("paused")) return;
    vIndex = (vIndex + 1) % vWords.length;
    vWord.textContent = vWords[vIndex];
  }, 3600);
})();
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){var n=document.getElementById('nav');if(n)n.classList.remove('open');var b=document.getElementById('burger');if(b)b.setAttribute('aria-expanded','false');});});

// v39: WhatsApp float fades out before footer text reaches it
(function () {
  var waFloat = document.querySelector(".wa-float");
  var footEl = document.querySelector("footer");
  if (waFloat && footEl && "IntersectionObserver" in window) {
    var fio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { waFloat.classList.toggle("hide", e.isIntersecting); });
    }, { threshold: 0, rootMargin: "0px 0px -90px 0px" });
    fio.observe(footEl);
  }
})();

/* Certificate modal */
(function(){
  var btn=document.getElementById('certBtn'),modal=document.getElementById('certModal'),close=document.getElementById('certClose');
  if(!btn||!modal||!close)return;
  function open(){modal.hidden=false;document.body.style.overflow='hidden';close.focus();}
  function shut(){modal.hidden=true;document.body.style.overflow='';btn.focus();}
  btn.addEventListener('click',open);
  close.addEventListener('click',shut);
  modal.addEventListener('click',function(e){if(e.target===modal)shut();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)shut();});
})();
