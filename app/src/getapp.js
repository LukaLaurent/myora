(function () {
  const APK = 'https://github.com/LukaLaurent/myora/releases/latest/download/myora.apk';
  const PKG = 'com.novafox.myora';
  const TXT = {
    en: { d: 'Get the Myora app for Android. It opens full screen, straight to your muscle map.', dl: 'Download the app', s: ['Tap Download, then open the file.', 'If Android asks, allow installs from your browser.', 'Open Myora from your home screen.'], open: 'I already have it', ios: 'On phones, Myora is only available as an Android app. On a computer, open myora.novafox.fr.' },
    fr: { d: 'Installe l’app Myora pour Android. Elle s’ouvre en plein écran, directement sur ta carte des muscles.', dl: 'Télécharger l’app', s: ['Touche Télécharger, puis ouvre le fichier.', 'Si Android le demande, autorise les installations depuis ton navigateur.', 'Ouvre Myora depuis ton écran d’accueil.'], open: 'Je l’ai déjà', ios: 'Sur téléphone, Myora existe seulement en app Android. Sur ordinateur, ouvre myora.novafox.fr.' }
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
  const ios = () => /iPhone|iPod/i.test(navigator.userAgent || '');
  function should() {
    if (/[?&]getapp\b/.test(location.search)) return true;
    if (!/^myora\.novafox\.fr$/.test(location.hostname)) return false;
    if (ios()) return true;
    const coarse = !!window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const small = Math.min(screen.width, screen.height) < 600;
    return coarse && (/Android/i.test(navigator.userAgent || '') || small) && !inApp();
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
    d.innerHTML = `<div class="ga-c"><img class="ga-logo" src="assets/icon.svg" alt=""><h1>Myora</h1><p class="ga-d"></p>${ios() ? '' : `
      <a class="ga-btn ga-dl" href="${APK}" rel="noopener"></a>
      <ol class="ga-steps"><li></li><li></li><li></li></ol>
      <a class="ga-btn ga-open" href="${open}"></a>`}</div>`;
    d.querySelector('.ga-d').textContent = ios() ? L.ios : L.d;
    if (!ios()) {
      d.querySelector('.ga-dl').textContent = L.dl;
      d.querySelectorAll('.ga-steps li').forEach((li, i) => { li.textContent = L.s[i]; });
      d.querySelector('.ga-open').textContent = L.open;
    }
    document.querySelector('.app').style.display = 'none';
    document.body.appendChild(d);
  }
  if (should()) { if (document.body) show(); else document.addEventListener('DOMContentLoaded', show); }
})();
