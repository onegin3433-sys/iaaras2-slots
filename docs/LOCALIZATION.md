# Localization policy

The game supports exactly three UI languages:
- `ru` — Russian
- `en` — English
- `es` — Argentine Spanish

## Mandatory rule for every new feature

Never add user-facing text as a hard-coded string in HTML or JavaScript.

1. Add every new UI string to all three language dictionaries in `public/app.js` (`I18N`, `RULES_I18N`, or `EXTRA_I18N`, depending on the screen).
2. Keep the same translation key in all three dictionaries. Do not rely on the English fallback for a missing key.
3. For static HTML, use `data-i18n="key"` for plain text or `data-i18n-html="key"` only when the translated value intentionally contains trusted markup. Use `data-i18n-title="key"` for title attributes.
4. For text created dynamically by JavaScript, use `xt("key")` (or `tr("key")` for the core dictionary) instead of literal UI copy.
5. For notifications, errors, empty states, loading labels, button states, accessibility labels, and payment messages, use translation keys too.
6. After changing language dictionaries, test all three language choices across Game, Shop, Top, Bonuses, Profile, Referrals, Statistics, and Rules. Also test toasts, errors, daily-bonus states, VIP states, and payment states.

## Review checklist

- [ ] Every new key exists in ru, en, and es.
- [ ] Argentine Spanish uses voseo and natural local phrasing where appropriate.
- [ ] No new Russian/English/Spanish UI copy is hard-coded in application logic.
- [ ] Switching language updates visible text without reloading the Mini App.
- [ ] Dynamic screens opened after switching language use the selected language.
- [ ] Currency, counts, dates, and numbers use the selected locale where applicable.

A change that adds visible text without translations in all three languages is incomplete and must not be merged or deployed.
