// The connect link's one-time code is for the app alone: taken off the address bar at once, so it is not kept in the
// browser's history, never read, never sent (docs/research/cfi-link.md, contract §1).
(function () {
  // A refused or failed connect comes back with `error=` (contract §1): said so, its value never shown.
  try {
    if (/[?&]error=/.test(location.search)) {
      var lead = document.getElementById("lead");
      if (lead) lead.textContent = "The connection was not completed.";
    }
  } catch (e) { /* the page's own words stay */ }
  try {
    if (location.search || location.hash) history.replaceState(null, "", location.pathname);
  } catch (e) { /* nothing to do without history */ }
})();
