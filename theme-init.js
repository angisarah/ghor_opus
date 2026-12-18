// Loaded in <head> on every page: applies the saved theme (or the OS preference)
// before first paint so there is no flash of the wrong colours.
(function () {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || (!t && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) { /* storage unavailable */ }
})();
