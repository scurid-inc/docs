// Synchronized preview guide: the selected step, the step list and the drawn App move together.
(function () {
  document.querySelectorAll(".sg").forEach(function (g) {
    var items = Array.prototype.slice.call(g.querySelectorAll(".sg__steps > li"));
    var back = g.querySelector(".sg__back");
    var next = g.querySelector(".sg__next");
    var now = g.querySelector(".sg__now");
    var plats = Array.prototype.slice.call(g.querySelectorAll(".sg__plat button"));
    var last = items.length;
    var nextLabel = next.textContent;
    var restartLabel = next.getAttribute("data-restart") || nextLabel;

    function step() { return parseInt(g.getAttribute("data-step"), 10) || 1; }

    function show(s) {
      s = Math.min(Math.max(s, 1), last);
      g.setAttribute("data-step", s);
      items.forEach(function (li, i) {
        var on = i + 1 === s;
        li.classList.toggle("is-on", on);
        li.querySelector(".sg__step").setAttribute("aria-current", on ? "step" : "false");
      });
      g.querySelectorAll(".sg-screen").forEach(function (el) {
        el.classList.toggle("is-on", el.getAttribute("data-screen") === String(s));
      });
      back.disabled = s === 1;
      next.textContent = s === last ? restartLabel : nextLabel;
      now.innerHTML = items[s - 1].querySelector(".sg__how").innerHTML;
    }

    function platform(p) {
      g.setAttribute("data-platform", p);
      plats.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-platform") === p)); });
      g.querySelectorAll(".sg-app").forEach(function (el) {
        el.classList.toggle("is-on", el.getAttribute("data-app") === p);
      });
    }

    items.forEach(function (li, i) {
      li.querySelector(".sg__step").addEventListener("click", function () { show(i + 1); });
    });
    back.addEventListener("click", function () { show(step() - 1); });
    next.addEventListener("click", function () { show(step() === last ? 1 : step() + 1); });
    plats.forEach(function (b) {
      b.addEventListener("click", function () { platform(b.getAttribute("data-platform")); });
    });
    // the highlighted control in the drawing does what it would do in the App
    g.querySelectorAll("[data-go]").forEach(function (el) {
      el.addEventListener("click", function () { show(parseInt(el.getAttribute("data-go"), 10)); });
    });

    // on a phone-sized screen, start with the iPhone app
    platform(window.matchMedia("(max-width: 59.9844em)").matches ? "phone" : "desktop");
    show(step());
  });
})();
