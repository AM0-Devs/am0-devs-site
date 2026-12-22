// İletişim sayfası: solda başlık ve diğer kanallar; sağda önce "basılı tut" doğrulaması (brand/verify.js), doğrulanınca
// e-posta taslağı görünümlü form ve e-posta kartı. Sunucu yok: "Gönder" doldurulmuş bir mailto: açar (brand/contact.js).
// Form işaretlemesi ve e-posta adresi sayfa kaynağında düz metin olarak durmaz: ikisi de .ct-gate üzerindeki data-form
// içinde paketlenir (pack), contact.js doğrulamadan sonra açıp sayfaya yerleştirir. Görünüm: styles/contact.css, verify.css.
// Konu "Test katılımı" seçilince uygulama, Google Play e-postası ve cihaz alanları açılır (CSS :has ile; JS gerekmez).
// Adres ?konu=destek|test|diger&urun=tiltmatch|okulnet ile açılırsa seçim hazır gelir (ürün sayfalarındaki test düğmesi).
import { email as address, github, icon, linkedin, list, logo, policies, policyHref, policyLanguage, productIcon, published } from '../ui.mjs';

export const contactTopics = ['destek', 'test', 'diger'];

// Paket: JSON → UTF-8 → bayt başına XOR → base64. Şifreleme değil; amaç kaynağı kazıyan botların formu ve adresi
// düz metin (ya da düz base64) olarak bulamaması. Çözen taraf: brand/contact.js > unpack.
const pack = (value) => Buffer.from(JSON.stringify(value)).map((byte, index) => byte ^ (37 + index % 91)).toString('base64');
// Paketteki işaretlemede adresin yeri; adres ayrı parçalarda durur ve doğrulama anında birleştirilir.
const email = '{email}';

export function contact(copy, root, language) {
  const page = copy.contact;
  const f = page.form;
  const security = policies.find((policy) => policy.key === 'security');
  // Hata satırı: alanın altında, aria-describedby ile bağlı; JS doldurur.
  const error = (id) => `<p class="ct-error" id="${id}-error" hidden>${icon('close')}<span></span></p>`;
  const optional = `<small>${f.optional}</small>`;
  // contact.js'in mailto için kullandığı metinler.
  const mail = JSON.stringify({ email, subjects: f.subjects, lines: f.lines, errors: f.errors, copied: f.copiedText, apps: Object.fromEntries(published.map((project) => [project.slug, project.name])) }).replaceAll('"', '&quot;');

  const form = `<form class="ct-form" aria-labelledby="ct-form-label" data-mail="${mail}">
        <h2 class="sr-only" id="ct-form-label">${f.label}</h2>
        <div class="ct-to"><span>${f.to}</span><b>${email}</b></div>

        <fieldset class="ct-topic">
          <legend class="ct-label">${f.topic}</legend>
          <div class="ct-seg">${list(contactTopics, (key, index) => `
            <label><input type="radio" name="${f.topic}" value="${key}"${index === 0 ? ' checked' : ''}><span>${f.topics[key]}</span></label>`)}
          </div>
        </fieldset>

        <div class="ct-field">
          <label class="ct-label" for="ct-name">${f.name}</label>
          <input id="ct-name" name="${f.lines.name}" type="text" autocomplete="name" aria-describedby="ct-name-error">
          ${error('ct-name')}
        </div>

        <div class="ct-test">
          <fieldset class="ct-field ct-apps" aria-describedby="ct-app-error">
            <legend class="ct-label">${f.app}</legend>
            <div class="ct-app-list">${list(published, (project) => `
              <label class="ct-app theme-${project.slug}"><input type="radio" name="${f.lines.app}" value="${project.slug}">${productIcon(project, root, 48)}<span><b>${project.name}</b><small>Google Play</small></span><i aria-hidden="true">${icon('check')}</i></label>`)}
            </div>
            ${error('ct-app')}
          </fieldset>
          <div class="ct-pair">
            <div class="ct-field">
              <label class="ct-label" for="ct-email">${f.playEmail}</label>
              <input id="ct-email" name="${f.lines.playEmail}" type="email" autocomplete="email" spellcheck="false" aria-describedby="ct-email-hint ct-email-error">
              <p class="ct-hint" id="ct-email-hint">${f.playEmailHint}</p>
              ${error('ct-email')}
            </div>
            <div class="ct-field">
              <label class="ct-label" for="ct-device">${f.device} ${optional}</label>
              <input id="ct-device" name="${f.lines.device}" type="text" autocomplete="off" aria-describedby="ct-device-hint">
              <p class="ct-hint" id="ct-device-hint">${f.deviceHint}</p>
            </div>
          </div>
        </div>

        <div class="ct-field">
          <label class="ct-label" for="ct-message"><span class="ct-when-other">${f.message}</span><span class="ct-when-test">${f.messageTest} ${optional}</span></label>
          <textarea id="ct-message" name="${f.message}" rows="6" aria-describedby="ct-message-error"></textarea>
          ${error('ct-message')}
        </div>

        <div class="ct-send">
          <button class="btn btn-primary" type="submit">${icon('send')}<span>${f.send}</span></button>
          <p class="ct-note">${f.note}</p>
        </div>
        <div class="ct-after" hidden>
          <p role="status">${f.ready.replace('{email}', `<b>${email}</b>`)}</p>
          <div class="actions">
            <a class="btn btn-secondary ct-draft" href="mailto:${email}">${icon('mail')}<span>${f.reopen}</span></a>
            <button class="btn btn-secondary ct-copy-text" type="button">${icon('copy')}<span>${f.copyText}</span></button>
            <span class="ct-copy-status" role="status"></span>
          </div>
        </div>
      </form>`;
  const card = `<div class="ct-mail">
          <p class="ct-label">${page.email}</p>
          <a class="ct-address" href="mailto:${email}">${email}</a>
          <p class="ct-mail-note">${page.emailNote}</p>
          <div class="ct-copy-row">
            <button class="btn btn-secondary ct-copy" type="button" data-copied="${page.copiedEmail}" data-failed="${page.copyFailed}" hidden>${icon('copy')}<span>${page.copyEmail}</span></button>
            <span class="ct-copy-status" role="status"></span>
          </div>
        </div>`;
  const [user, domain] = address.split('@');
  const verify = JSON.stringify(page.verify).replaceAll('"', '&quot;');

  return `<div class="container ct">
      <header class="ct-head">
        <h1>${page.title}</h1>
        <p class="ct-intro">${page.intro}</p>
      </header>

      <div class="ct-gate" data-verify="${verify}" data-form="${pack({ form, card, mail: [user, domain] })}">
        <noscript><p class="ct-noscript">${page.verify.noscript}</p></noscript>
      </div>

      <aside class="ct-side" aria-label="${page.elsewhere}">
        <ul class="ct-channels">
          <li><a class="ct-channel" href="${github}" rel="noopener">${logo('github')}<span><b>GitHub</b><small>${page.github}</small></span>${icon('arrow')}</a></li>
          <li><a class="ct-channel" href="${linkedin}" rel="noopener">${logo('linkedin')}<span><b>LinkedIn</b><small>${page.linkedin}</small></span>${icon('arrow')}</a></li>
        </ul>
        <p class="ct-security">${page.security} <a href="${policyHref(root, language, security)}">${security[policyLanguage(language, security)].title}</a></p>
      </aside>
    </div>`;
}
