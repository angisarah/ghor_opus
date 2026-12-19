// Loaded in <head> on every page, before first paint:
// • applies the saved theme (or the OS preference) so there is no flash of the wrong colours;
// • picks the language: ?lang= in the URL (then remembered) > saved choice > browser language > English.
//   It sets <html lang>; for Amharic/Tigrinya it also adds .i18n-pending, which keeps the page
//   hidden until shared.js has translated it (shared.css has a fallback so it never stays hidden).
(function () {
  var root = document.documentElement;
  var read = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };

  var t = read('theme');
  if (t === 'dark' || (!t && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.setAttribute('data-theme', 'dark');
  }

  if (/admin\.html$/.test(location.pathname)) return; // the editor stays in English

  var LANGS = ['en', 'am', 'ti'];
  var fromUrl = (location.search.match(/[?&]lang=([a-z]{2})(?:&|$)/) || [])[1];
  var lang = LANGS.indexOf(fromUrl) >= 0 ? fromUrl : null;
  if (lang) { try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ } }
  if (!lang) lang = read('lang');
  if (LANGS.indexOf(lang) < 0) {
    lang = 'en';
    var prefs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (code === 'am' || code === 'ti') { lang = code; break; }
      if (code === 'en') break;
    }
  }
  root.lang = lang;
  if (lang !== 'en') root.classList.add('i18n-pending');
})();
