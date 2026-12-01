import { languages, locales, notices, unavailable, translate, translatePage, verifyTranslatedEdition } from './localization.mjs';

let language = 'de';
const t = value => translate(value, language);

function updateLanguageLinks() {
  for (const link of document.querySelectorAll('[data-language]')) {
    const url = new URL(location.href);
    url.searchParams.set('lang', link.dataset.language);
    link.href = url.href;
    if (link.dataset.language === language) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

async function initializeLanguage() {
  const requested = new URL(location.href).searchParams.get('lang') || 'de';
  const note = document.querySelector('#translation-status');
  try {
    if (!languages.includes(requested)) throw new Error(`Unsupported language: ${requested}`);
    if (requested !== 'de') {
      const response = await fetch('/civic/edition.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Approved edition unavailable');
      await verifyTranslatedEdition(await response.json());
    }
    translatePage(document, requested);
    language = requested;
    if (language !== 'de') {
      note.textContent = notices[language];
      note.lang = language;
      note.hidden = false;
    }
  } catch (error) {
    console.error('Civic translation unavailable:', error);
    const noticeLanguage = requested === 'fr' ? 'fr' : 'en';
    note.textContent = unavailable[noticeLanguage];
    note.lang = noticeLanguage;
    note.hidden = false;
  }
  document.querySelector('.languages').hidden = false;
  updateLanguageLinks();
  document.querySelector('#support-interest').href = `mailto:info@errandom.com?subject=${encodeURIComponent(t('Civic: Einmalige Unterstützung'))}`;
  document.querySelector('a[href*="Korrekturhinweis"]').href = `mailto:info@errandom.com?subject=${encodeURIComponent(t('Civic: Korrekturhinweis'))}`;
}

function revealEvidence() {
  const id = location.hash.slice(1);
  if (!id.startsWith('quelle-')) return;
  const evidence = document.getElementById(id);
  const details = evidence?.closest('details');
  if (details) {
    details.open = true;
    evidence.scrollIntoView({ block: 'start' });
  }
}

document.querySelectorAll('.evidence-list').forEach(details => { details.open = false; });
await initializeLanguage();
window.addEventListener('hashchange', () => { updateLanguageLinks(); revealEvidence(); });
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#quelle-"]');
  if (link) document.getElementById(link.hash.slice(1))?.closest('details')?.setAttribute('open', '');
});
revealEvidence();
let printedDetails = [];
window.addEventListener('beforeprint', () => {
  printedDetails = [...document.querySelectorAll('.brief details:not([open])')];
  printedDetails.forEach(details => { details.open = true; });
});
window.addEventListener('afterprint', () => {
  printedDetails.forEach(details => { details.open = false; });
  printedDetails = [];
});

const status = document.querySelector('#service-status');
const feedback = document.querySelector('#form-feedback');
const interest = document.querySelector('#interest-form');
const subscribe = document.querySelector('#subscribe-form');
const result = document.querySelector('#interest-result');
let apiBase = null;

interest.addEventListener('submit', event => {
  event.preventDefault();
  const choice = interest.elements.interest.value;
  const labels = { free: 'kostenlose Ausgabe', annual: 'Civic Plus für CHF 60/Jahr', monthly: 'Civic Plus für CHF 6/Monat' };
  const body = t('Guten Tag\n\nIch interessiere mich für %CHOICE%. Bitte informieren Sie mich, wenn das Angebot startet.\n\nMir ist bewusst: Dies ist nur eine Interessensmeldung, keine Newsletter-Anmeldung, keine bezahlte Mitgliedschaft und keine Zahlung.\n\nFreundliche Grüsse').replace('%CHOICE%', t(labels[choice]));
  document.querySelector('#interest-mail').href = `mailto:info@errandom.com?subject=${encodeURIComponent(t('errandom Civic: Interesse'))}&body=${encodeURIComponent(body)}`;
  result.hidden = false;
});
interest.addEventListener('change', () => { result.hidden = true; });
document.querySelector('#plus-action').addEventListener('click', () => {
  if (!apiBase) { interest.elements.interest.value = 'annual'; result.hidden = true; }
});
subscribe.addEventListener('submit', async event => {
  event.preventDefault();
  if (!apiBase || !subscribe.reportValidity()) return;
  const button = subscribe.querySelector('button');
  button.disabled = true;
  feedback.textContent = '';
  try {
    const response = await fetch(`${apiBase}/api/subscribe`, {
      method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: subscribe.elements.email.value.trim(), consent: subscribe.elements.consent.checked })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? 'Die Anmeldung konnte nicht gestartet werden.');
    feedback.textContent = t('Die Bestätigungs-E-Mail wurde vom Versanddienst angenommen. Öffnen Sie ihren Link; Ihre Anmeldung ist noch nicht bestätigt.');
  } catch (error) {
    console.error('Civic signup failed:', error);
    feedback.textContent = t('Anmeldung nicht abgeschlossen. Bitte versuchen Sie es später erneut.');
  } finally { button.disabled = false; }
});

async function loadServices() {
  try {
    const response = await fetch('/civic/config.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Service-Konfiguration nicht verfügbar.');
    const config = await response.json();
    if (config.supportUrl) {
      try {
        const support = new URL(config.supportUrl);
        if (support.protocol !== 'https:' || support.hostname !== 'buy.stripe.com' || support.port ||
            support.username || support.password || support.pathname.length < 2) throw new Error('Ungültige Unterstützungsadresse.');
        const action = document.querySelector('#support-action');
        action.href = support.href;
        action.hidden = false;
        document.querySelector('#support-status').textContent = t('Einmaliger Beitrag auf der externen Stripe-Zahlungsseite. Prüfen Sie Empfänger, Betrag und Zahlungsart vor dem Bestätigen. Kein Civic Plus-Abonnement.');
      } catch (error) {
        console.error('Civic support configuration failed:', error);
        document.querySelector('#support-status').textContent = t('Die direkte Unterstützungsfunktion ist derzeit nicht verfügbar. Nutzen Sie die E-Mail-Anfrage; sie startet keine Zahlung.');
      }
    }
    if (!config.apiBase) return;
    const url = new URL(config.apiBase);
    if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) throw new Error('Ungültige API-Adresse.');
    apiBase = config.apiBase.replace(/\/$/, '');
    const health = await fetch(`${apiBase}/api/health`, { cache: 'no-store' });
    if (!health.ok) throw new Error('Der Anmeldedienst antwortet nicht.');
    const readiness = await health.json();
    if (readiness.emailReady) {
      subscribe.hidden = false;
      interest.hidden = true;
      status.textContent = t(readiness.billingReady
        ? 'Kostenlos per E-Mail dabei sein oder im persönlichen Zugang bewusst Civic Plus wählen. Die kostenlose Anmeldung startet kein kostenpflichtiges Abo.'
        : 'Die kostenlose E-Mail-Anmeldung ist verbunden. Civic Plus ist noch nicht für Zahlungen freigeschaltet.');
    } else {
      apiBase = null;
      status.textContent = t('E-Mail-Versand ist noch nicht verbunden. Eine Interessensmeldung per E-Mail bleibt möglich.');
    }
    if (readiness.billingReady) {
      const action = document.querySelector('#plus-action');
      action.href = '/civic/account/?plan=annual';
      action.textContent = t('Civic Plus im persönlichen Zugang wählen');
    }
  } catch (error) {
    apiBase = null;
    console.error('Civic service status failed:', error);
    status.textContent = t('Der automatische Anmeldedienst ist derzeit nicht verfügbar. Nutzen Sie die Interessensmeldung; sie startet weder ein Abo noch eine Zahlung.');
  }
}
async function sourceStatus() {
  const target = document.querySelector('#source-status');
  try {
    const response = await fetch('/civic/source-status.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Quellenstatus nicht verfügbar.');
    const report = await response.json();
    const checked = Date.parse(report.checkedAt);
    if (!Number.isFinite(checked) || checked > Date.now() + 60000) throw new Error('Ungültiger Prüfzeitpunkt.');
    const stale = Date.now() - checked > 48 * 3600000;
    const failures = report.results.filter(item => item.state !== 'available').length;
    const registryResponse = await fetch('/civic/sources.json', { cache: 'no-store' });
    if (!registryResponse.ok) throw new Error('Quellenregister nicht verfügbar.');
    const registry = await registryResponse.json();
    const changed = registry.filter(source => source.reviewedHash && report.results.some(item =>
      item.id === source.id && item.state === 'available' && item.hash !== source.reviewedHash)).length;
    const stamp = new Intl.DateTimeFormat(locales[language], { dateStyle: 'medium', timeStyle: 'short' }).format(checked);
    target.textContent = [
      t('Quellen zuletzt abgerufen: %STAMP%.').replace('%STAMP%', stamp),
      ...(stale ? [t('Prüfung überfällig.')] : []),
      ...(failures ? [t('%COUNT% Quelle(n) derzeit nicht abrufbar.').replace('%COUNT%', failures)] : []),
      ...(changed ? [t('%COUNT% Quelle(n) seit der Freigabe geändert; eine erneute Prüfung ist nötig.').replace('%COUNT%', changed)] : []),
      t('Ein Quellenabruf ist keine redaktionelle Freigabe.')
    ].join(' ');
  } catch (error) {
    console.error('Civic source status failed:', error);
    target.textContent = t('Quellenstatus derzeit nicht prüfbar. Die amtlichen Links bleiben verfügbar; wir behaupten keine aktuelle redaktionelle Freigabe.');
  }
}
loadServices();
sourceStatus();
document.querySelector('#interest-form').hidden = false;
