(function () {
  const APK = 'https://github.com/LukaLaurent/myora/releases/latest/download/myora.apk';
  const PKG = 'com.novafox.myora';
  const TXT = {
    en: { d: 'Get the Myora app for Android. It opens full screen, straight to your muscle map.', dl: 'Download the app', s: ['Tap Download, then open the file.', 'If Android asks, allow installs from your browser.', 'Open Myora from your home screen.'], open: 'I already have it', web: 'Use it in the browser' },
    fr: { d: 'Installe l’app Myora pour Android. Elle s’ouvre en plein écran, directement sur ta carte des muscles.', dl: 'Télécharger l’app', s: ['Touche Télécharger, puis ouvre le fichier.', 'Si Android le demande, autorise les installations depuis ton navigateur.', 'Ouvre Myora depuis ton écran d’accueil.'], open: 'Je l’ai déjà', web: 'Utiliser dans le navigateur' }
  };
  const ss = {
    get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { } }
  };
  function inApp() {
    if (/[?&]app=1\b/.test(location.search) || /^android-app:\/\/com\.novafox\.myora/.test(document.referrer || '')) ss.set('myora.app', '1');
    if (ss.get('myora.app') === '1') return true;
    return ['standalone', 'fullscreen', 'minimal-ui'].some(m => window.matchMedia && window.matchMedia('(display-mode: ' + m + ')').matches);
  }
  function should() {
    if (/[?&]getapp\b/.test(location.search)) return true;
    if (!/^myora\.novafox\.fr$/.test(location.hostname)) return false;
    const android = /Android/i.test(navigator.userAgent || '');
    const phone = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return android && phone && !inApp() && ss.get('myora.web') !== '1';
  }
  function lang() {
    try { const s = JSON.parse(localStorage.getItem('myora.v1') || '{}'); if (s.lang === 'fr' || s.lang === 'en') return s.lang; } catch (e) { }
    return /^fr/i.test(navigator.language || '') ? 'fr' : 'en';
  }
  function show() {
    const L = TXT[lang()];
    const open = 'intent://myora.novafox.fr/?app=1#Intent;scheme=https;package=' + PKG + ';S.browser_fallback_url=' + encodeURIComponent(APK) + ';end';
    const d = document.createElement('div');
    d.id = 'getapp';
    d.innerHTML = `<div class="ga-c"><img class="ga-logo" src="assets/icon.svg" alt=""><h1>Myora</h1><p class="ga-d"></p>
      <a class="ga-btn ga-dl" href="${APK}" rel="noopener"></a>
      <ol class="ga-steps"><li></li><li></li><li></li></ol>
      <a class="ga-btn ga-open" href="${open}"></a>
      <button class="ga-web" type="button"></button></div>`;
    d.querySelector('.ga-d').textContent = L.d;
    d.querySelector('.ga-dl').textContent = L.dl;
    d.querySelectorAll('.ga-steps li').forEach((li, i) => { li.textContent = L.s[i]; });
    d.querySelector('.ga-open').textContent = L.open;
    const web = d.querySelector('.ga-web');
    web.textContent = L.web;
    web.addEventListener('click', () => { ss.set('myora.web', '1'); d.remove(); });
    document.body.appendChild(d);
  }
  if (should()) { if (document.body) show(); else document.addEventListener('DOMContentLoaded', show); }
})();
