// Language menu: go straight to the page the menu item names.
// The theme otherwise rewrites the target from the address it is on, which sends a reader who is on
// /latest/ to the English page whatever language they pick.
document.addEventListener("click", function (e) {
  var a = e.target && e.target.closest ? e.target.closest("a[hreflang]") : null;
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  window.location.assign(a.href);
}, true);
