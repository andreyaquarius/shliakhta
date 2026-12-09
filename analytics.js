const measurementId = 'G-NY8JGLS5S0';
const isProduction = location.origin === 'https://shliakhta.trekerrodu.com.ua';
const preferenceKey = 'shliakhta-analytics-consent';
const disableKey = `ga-disable-${measurementId}`;
const notice = document.getElementById('analyticsNotice');
let tagLoaded = false;

function readPreference() {
  try {
    const choice = JSON.parse(localStorage.getItem(preferenceKey));
    return typeof choice?.allowed === 'boolean' ? choice.allowed : null;
  } catch {
    return null;
  }
}

function applyPreference(allowed) {
  if (!isProduction) return;
  window[disableKey] = !allowed;
  if (!allowed) {
    for (const cookie of ['shliakhta_ga', `shliakhta_ga_${measurementId.slice(2)}`]) {
      document.cookie = `${cookie}=; Max-Age=0; Path=/; Secure; SameSite=Lax`;
    }
    return;
  }
  if (tagLoaded) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
    cookie_prefix: 'shliakhta',
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
  tagLoaded = true;
}

const savedPreference = readPreference();
applyPreference(savedPreference === true);
notice.hidden = savedPreference !== null;

notice.addEventListener('click', event => {
  const button = event.target.closest('[data-analytics-choice]');
  if (!button) return;
  const allowed = button.dataset.analyticsChoice === 'allow';
  try {
    localStorage.setItem(preferenceKey, JSON.stringify({ allowed, decidedAt: new Date().toISOString() }));
  } catch {}
  applyPreference(allowed);
  notice.hidden = true;
});

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-analytics-settings]');
  if (!trigger) return;
  trigger.closest('dialog')?.close();
  notice.hidden = false;
  document.getElementById('analyticsTitle').focus();
});

window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  const allowed = readPreference();
  applyPreference(allowed === true);
  notice.hidden = allowed !== null;
});
