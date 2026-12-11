/* Progressive enhancement only: all content is already in the HTML for search engines.
   This script toggles the mobile menu and filters what is on screen.
   It stores nothing and sends nothing anywhere. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  var toggle = $("navToggle"), nav = $("mainNav");
  if (toggle && nav) toggle.addEventListener("click", function () {
    toggle.setAttribute("aria-expanded", String(nav.classList.toggle("is-open")));
  });

  /* ---- Home: search / filter city cards ---- */
  var q = $("citySearch"), sel = $("cityFilter");
  if (q && sel) {
    var count = $("resultCount"), none = $("noResults"), form = $("directoryForm"),
        cards = [].slice.call(document.querySelectorAll(".city-card[data-search]"));
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); });
    var applyCities = function () {
      var term = q.value.trim().toLowerCase(), id = sel.value, shown = 0;
      cards.forEach(function (c) {
        var ok = (!id || c.dataset.city === id) && (!term || c.dataset.search.indexOf(term) > -1);
        c.hidden = !ok; if (ok) shown++;
      });
      if (none) none.hidden = shown !== 0;
      if (count) count.textContent = (term || id) ? "Showing " + shown + " of " + cards.length + " cities." : "Showing all " + cards.length + " cities.";
    };
    q.addEventListener("input", applyCities); sel.addEventListener("change", applyCities); applyCities();
  }

  /* ---- City pages: filter restaurants by locality and meal ---- */
  var rf = $("restaurantFilter");
  if (rf) {
    var loc = $("localityFilter"), out = $("restaurantCount"),
        chips = [].slice.call(rf.querySelectorAll("[data-meal-filter]")),
        locs = [].slice.call(document.querySelectorAll(".locality-card"));
    rf.addEventListener("submit", function (e) { e.preventDefault(); });
    var applyRestaurants = function () {
      var want = chips.filter(function (c) { return c.getAttribute("aria-pressed") === "true"; })
                      .map(function (c) { return c.getAttribute("data-meal-filter"); });
      var shown = 0;
      locs.forEach(function (li) {
        var okLoc = !loc.value || li.dataset.locality === loc.value, any = false;
        [].slice.call(li.querySelectorAll(".restaurant-card")).forEach(function (card) {
          var meals = (card.getAttribute("data-meals") || "").split(" ");
          var okMeal = !want.length || want.some(function (m) { return meals.indexOf(m) > -1; });
          var real = !card.hasAttribute("data-placeholder");
          var vis = okLoc && okMeal && (real || !want.length);
          card.hidden = !vis; if (vis) { any = true; if (real) shown++; }
        });
        li.hidden = !any;
      });
      out.textContent = "Showing " + shown + (shown === 1 ? " restaurant." : " restaurants.");
    };
    loc.addEventListener("change", applyRestaurants);
    chips.forEach(function (c) { c.addEventListener("click", function () {
      c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true")); applyRestaurants();
    }); });
    applyRestaurants();
  }
})();
