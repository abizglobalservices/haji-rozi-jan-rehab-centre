(function () {
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -4% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    window.setTimeout(function () {
      revealEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
      });
    }, 350);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  var tabData = [
    {
      tag: "Doctor Led",
      title: "No plan before assessment",
      body: "Each case starts with assessment by Dr. Gulab Shah (MBBS, MD, RMP (Pak), Registration No. 12343-N). Only after understanding the full situation is a treatment plan prepared and explained.",
      chips: ["Confidential discussion", "Clear explanation"]
    },
    {
      tag: "Family Support",
      title: "Recovery is a family journey",
      body: "Parents, spouses and family members are guided from the first call, through treatment, to aftercare at home, so support continues where recovery is lived every day.",
      chips: ["Guidance for parents", "Support for spouses"]
    },
    {
      tag: "Privacy",
      title: "Dignity at every step",
      body: "The first conversation is private. Share only what you are comfortable sharing on call or WhatsApp, and ask anything before deciding the next step.",
      chips: ["Private first call", "No obligation to decide"]
    },
    {
      tag: "Aftercare",
      title: "Support after treatment",
      body: "After the main treatment phase, follow-up and aftercare guidance helps the patient stay on track and helps the family know what to watch for at home.",
      chips: ["Follow-up guidance", "Family aftercare"]
    }
  ];
  var tabs = document.querySelectorAll(".tab");
  var tag = document.getElementById("tabTag");
  var title = document.getElementById("tabTitle");
  var body = document.getElementById("tabBody");
  var chips = document.getElementById("tabChips");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var d = tabData[Number(tab.getAttribute("data-tab"))];
      tabs.forEach(function (t) {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      tag.textContent = d.tag;
      title.textContent = d.title;
      body.textContent = d.body;
      chips.innerHTML = d.chips.map(function (c) {
        return "<span>" + c + "</span>";
      }).join("");
    });
  });

  var pinWrap = document.getElementById("pinWrap");
  var pinBar = document.getElementById("pinBar");
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function updatePin() {
    if (reduced) {
      steps.forEach(function (s) { s.style.opacity = "1"; s.style.transform = "none"; });
      pinBar.style.width = "100%";
      return;
    }
    var rect = pinWrap.getBoundingClientRect();
    var total = pinWrap.offsetHeight - window.innerHeight;
    var progress = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    pinBar.style.width = (progress * 100).toFixed(1) + "%";
    steps.forEach(function (step, i) {
      var start = i * 0.22;
      var local = clamp((progress - start) / 0.2, 0, 1);
      var eased = 1 - Math.pow(1 - local, 3);
      step.style.opacity = (0.25 + 0.75 * eased).toFixed(3);
      step.style.transform =
        "translateY(" + ((1 - eased) * 46).toFixed(1) + "px) scale(" +
        (0.96 + 0.04 * eased).toFixed(3) + ")";
    });
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () {
        updatePin();
        ticking = false;
      });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updatePin();
})();
