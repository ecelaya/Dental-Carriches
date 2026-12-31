// Aviso de cookies y mapas de Google.
// Los mapas llevan la dirección en data-src y solo se cargan si la persona lo acepta.
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = name + '=' + value + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax;Secure';
}

function getCookie(name) {
  const found = document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith(name + '='));
  return found ? found.substring(name.length + 1) : null;
}

function showBanner() { document.getElementById('cookieBanner').classList.add('visible'); }
function hideBanner() { document.getElementById('cookieBanner').classList.remove('visible'); }

function updateMaps(allowed) {
  document.querySelectorAll('iframe[data-src]').forEach(map => {
    if (allowed && !map.getAttribute('src')) map.src = map.dataset.src;
    if (!allowed) map.removeAttribute('src');
    map.hidden = !allowed;
    map.parentElement.querySelector('.mapa-aviso').hidden = allowed;
  });
}

function saveConsent(value) {
  const before = getCookie('cookie_consent');
  setCookie('cookie_consent', value, 365);
  hideBanner();
  // Al retirar el permiso se recarga para descartar los mapas ya abiertos
  if (before === 'accepted' && value === 'rejected') { location.reload(); return; }
  updateMaps(value === 'accepted');
}

function acceptCookies() { saveConsent('accepted'); }
function rejectCookies() { saveConsent('rejected'); }

document.addEventListener('DOMContentLoaded', () => {
  const consent = getCookie('cookie_consent');
  updateMaps(consent === 'accepted');
  if (!consent) setTimeout(showBanner, 800);
  document.querySelectorAll('[data-cookie-settings]').forEach(b => b.addEventListener('click', showBanner));
});
