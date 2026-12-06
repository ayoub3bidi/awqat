# Store listing

Copy-paste source for the Chrome Web Store and Firefox Add-ons (AMO) dashboards. Each block
below is one dashboard field. Keep it in step with the privacy policy
(`site/src/pages/privacy-copy.tsx`): when a permission or a data flow changes, both change in
the same PR.

The name and the short summary come from the manifest (`public/_locales/*/messages.json`), so
neither store asks for them again on Chrome, and AMO pre-fills them.

## Shared

- Homepage: `https://awqat.ayoub3bidi.me`
- Support: `https://awqat.ayoub3bidi.me` (switch to GitHub issues once the repo is public)
- Support email: `contact@ayoub3bidi.me`
- Privacy policy: `https://awqat.ayoub3bidi.me/privacy`
- License: MIT
- Price: free. No in-app purchases, no ads.

Screenshots and the promo tile are in `store/images/`.

## Descriptions

### English

```text
Awqat puts a countdown to the next prayer in your browser toolbar, then glows softly and lets you know when it's time. No dashboard, no ads, no account.

• Lives in your toolbar: in the last half hour before each prayer, the badge counts down the minutes. Pick 15 min, 1 h or always instead. Hover it for the exact time ("Asr at 15:42").
• Glows and notifies when it's time: at each prayer the badge pulses for one minute and a notification appears. Turn either off if you prefer quiet.
• The adhan on your page (optional, off by default): at prayer time the page dims and the adhan, its du'a and a hadith appear line by line, silently, for a minute. Click or press Esc to close it.
• Hijri date and Jumu'ah: the popup shows today's Hijri date, which you can shift by a day or two to match your country's moon sighting. On Fridays, Dhuhr is named Jumu'ah.
• Right for where you pray: times are computed on your device from your location. The calculation method is picked from your country (including the official Tunisian, Algerian and Moroccan ones), and you can shift any prayer by a few minutes to match your mosque.
• Speaks your language: English, French and Arabic, with a full right-to-left layout.
• Light and dark: follows your browser's theme, or pick one yourself.

Five prayers only. Sunrise isn't a prayer, so after Fajr the countdown goes straight to Dhuhr.

Tip: pin Awqat from the Extensions menu (puzzle icon) to see the countdown.

Private by design: no account, no analytics, no ads. Prayer times are computed offline. Only two things ever leave your device: your coordinates, once, when you tap "Use my location" (to find your city's name), and the text you type when you search for a city. Full policy: https://awqat.ayoub3bidi.me/privacy

Free and open source (MIT).
```

### Français

```text
Awqat affiche un compte à rebours jusqu'à la prochaine prière dans la barre d'outils de votre navigateur, puis s'illumine doucement et vous prévient quand l'heure arrive. Pas de tableau de bord, pas de pub, pas de compte.

• Dans votre barre d'outils : dans la dernière demi-heure avant chaque prière, un badge décompte les minutes. Choisissez plutôt 15 min, 1 h ou en permanence. Survolez-le pour voir l'heure exacte.
• S'illumine et vous prévient : à chaque prière, le badge pulse pendant une minute et une notification s'affiche. Vous pouvez couper l'un ou l'autre si vous préférez le calme.
• L'adhan sur votre page (facultatif, désactivé par défaut) : à l'heure de la prière, la page s'assombrit et l'adhan, son invocation et un hadith s'affichent ligne par ligne, sans son, pendant une minute. Un clic ou Échap le ferme.
• Date hégirienne et Joumou'a : la fenêtre affiche la date hégirienne du jour, que vous pouvez décaler d'un ou deux jours pour suivre l'observation du croissant dans votre pays. Le vendredi, Dhuhr devient Joumou'a.
• Juste, là où vous priez : les horaires sont calculés sur votre appareil à partir de votre position. La méthode est choisie selon votre pays (dont les méthodes officielles de la Tunisie, de l'Algérie et du Maroc), et vous pouvez décaler chaque prière de quelques minutes pour suivre votre mosquée.
• Parle votre langue : français, anglais et arabe, avec une mise en page entièrement de droite à gauche pour l'arabe.
• Clair et sombre : suit le thème de votre navigateur, ou choisissez vous-même.

Cinq prières seulement. Le lever du soleil n'est pas une prière : après Fajr, le compte à rebours passe directement à Dhuhr.

Astuce : épinglez Awqat depuis le menu Extensions (icône de puzzle) pour voir le compte à rebours.

Respecte votre vie privée : pas de compte, pas de statistiques, pas de pub. Les horaires sont calculés hors ligne. Seules deux choses quittent votre appareil : vos coordonnées, une fois, quand vous touchez « Utiliser ma position » (pour trouver le nom de votre ville), et le texte que vous tapez quand vous cherchez une ville. Politique complète : https://awqat.ayoub3bidi.me/fr/privacy

Gratuit et open source (MIT).
```

### العربية

```text
يضع «أوقات» عدًّا تنازليًا للصلاة القادمة في شريط متصفحك، ثم يتوهّج بلطف وينبّهك عند حلول وقتها. بلا لوحات معقّدة، بلا إعلانات، بلا حساب.

• في شريط الأدوات: في آخر نصف ساعة قبل كل صلاة، تعدّ الشارة الدقائق المتبقية. ويمكنك اختيار 15 دقيقة أو ساعة أو طوال الوقت. مرّر المؤشّر فوقها لترى الوقت بالضبط.
• يتوهّج وينبّهك عند حلول الوقت: عند كل صلاة تنبض الشارة دقيقة واحدة ويظهر إشعار. يمكنك إيقاف أيٍّ منهما إن فضّلت الهدوء.
• الأذان على صفحتك (اختياري ومعطّل افتراضيًا): عند وقت الصلاة تخفت الصفحة ويظهر الأذان ثم دعاؤه وحديث، سطرًا بسطر، دون صوت، لمدة دقيقة. يُغلق بنقرة أو بزر Esc.
• التاريخ الهجري والجمعة: تعرض النافذة التاريخ الهجري لليوم، ويمكنك تقديمه أو تأخيره يومًا أو يومين ليوافق رؤية الهلال في بلدك. وفي يوم الجمعة يُسمّى الظهر «الجمعة».
• دقيق حيث تصلّي: تُحسب الأوقات على جهازك انطلاقًا من موقعك. تُختار طريقة الحساب حسب بلدك (ومنها الطرق الرسمية في تونس والجزائر والمغرب)، ويمكنك تعديل أي صلاة ببضع دقائق لتطابق مسجدك.
• بلغتك: العربية والفرنسية والإنجليزية، مع اتجاه كامل من اليمين إلى اليسار.
• فاتح وداكن: يتبع مظهر متصفحك، أو اختر ما يناسبك.

خمس صلوات فقط. الشروق ليس صلاة، لذلك ينتقل العدّ بعد الفجر مباشرة إلى الظهر.

نصيحة: ثبّت «أوقات» من قائمة الإضافات (أيقونة قطعة الأحجية) لترى العدّ التنازلي.

خصوصيتك أولًا: بلا حساب، بلا تتبّع، بلا إعلانات. تُحسب مواقيت الصلاة دون اتصال. لا يغادر جهازك سوى أمرين: إحداثياتك، مرة واحدة عند الضغط على «استخدم موقعي» (لمعرفة اسم مدينتك)، والنص الذي تكتبه عند البحث عن مدينة. السياسة كاملة: https://awqat.ayoub3bidi.me/ar/privacy

مجاني ومفتوح المصدر (MIT).
```

## Chrome Web Store

### Store listing tab

- Category: Productivity › Tools (alternative: Lifestyle › Well-being)
- Language: English (default); add French and Arabic under "Localized listings" with the
  descriptions above.
- Store icon: `public/icon/128.png`
- Screenshots: `store/images/screenshot-*.png` (1280×800)
- Small promo tile: `store/images/promo-440x280.png`
- YouTube video: add the trailer link once it's up.
- Homepage URL and support URL: see Shared.
- Mature content: no.

### Privacy tab

Single purpose:

```text
Shows the time left until the next Islamic prayer in the toolbar badge, and marks the moment the prayer time arrives.
```

Permission justifications:

| Field                                    | Text                                                                                                                                                                                                                    |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `storage`                                | `Saves the user's location (coordinates, city, country, time zone) and settings so prayer times can be computed on the device.`                                                                                         |
| `alarms`                                 | `Updates the countdown badge every minute and fires at the exact prayer time to glow the badge and show the notification. A service worker cannot keep its own timer.`                                                  |
| `geolocation`                            | `Used only when the user taps "Use my location" in the popup, to compute prayer times for where they are. Declared so the popup gets the position without a prompt that would close it.`                                |
| `notifications`                          | `Shows one system notification at each prayer time. The user can turn it off in the settings.`                                                                                                                          |
| `scripting`                              | `Used only when the user turns on the optional "Adhan on the page" setting: at prayer time it draws a one-minute overlay with the adhan text on the active tab. Nothing on the page is read or sent.`                   |
| Host permission (`<all_urls>`, optional) | `Optional, requested only when the user turns on "Adhan on the page", and given back when they turn it off. Needed to draw the prayer-time overlay on whichever tab is active. The extension never reads page content.` |

Remote code: **No, I am not using remote code.**

Data usage, check only:

- **Location**: coordinates are sent once to BigDataCloud when the user taps "Use my location",
  to get the city name; the city name the user types is sent to Open-Meteo to find it.

Leave every other category unchecked (no personal info, health, financial, authentication,
communications, web history, user activity or website content).

Check all three certifications (not sold, not used for unrelated purposes, not used for
creditworthiness).

Privacy policy URL: see Shared.

### Distribution tab

- Free, all regions, Public.

## Firefox Add-ons (AMO)

- Add-on URL: `https://addons.mozilla.org/firefox/addon/awqat/`
- Summary: use the English manifest description (AMO pre-fills it, 250 characters max).
- Description: the English and French descriptions above, using the "Localize for" menu on
  Edit Product Page. AMO has no Arabic listing locale, so there's no Arabic description there;
  the add-on itself is still fully in Arabic.
- Categories: Alerts & Updates
- Tags: none. AMO only offers a fixed list (ad blocker, vpn, youtube…) and none fits Awqat.
- Homepage: `https://awqat.ayoub3bidi.me` (Additional Details). Contributions URL:
  `https://github.com/sponsors/ayoub3bidi`.
- Icon and screenshots: upload `public/icon/128.png` and `store/images/screenshot-*.png` under
  Images. AMO doesn't take the manifest icon, so without this it shows a puzzle piece.
- Support email and website: see Shared.
- License: MIT
- Privacy policy (AMO wants the text itself): paste the short version and the link:

```text
Awqat has no account, no analytics, no ads and no server of its own. Prayer times are computed on your device. Two things can leave it: your coordinates, once, when you tap "Use my location" (sent to BigDataCloud to get your city's name), and the text you type when you search for a city (sent to Open-Meteo). Settings are stored in the browser's sync storage. Awqat never reads the pages you visit. Full policy: https://awqat.ayoub3bidi.me/privacy
```

- Source code: **Yes**. Upload `awqat-<version>-sources.zip` from the same GitHub release. If
  the submission flow doesn't ask, upload it afterwards under Manage Status & Versions › the
  version › Source code.
- Notes to reviewer:

```text
Build (Node 24, pnpm 10, any OS):
  corepack enable
  pnpm install --frozen-lockfile
  pnpm zip:firefox
The result is .output/awqat-<version>-firefox.zip; its files are the same as in the uploaded zip.

The bundle is WXT (Vite) + React + Tailwind. adhan-js computes prayer times offline.

Network: the popup calls api.bigdatacloud.net once when the user taps "Use my location" (reverse geocoding for the city name) and geocoding-api.open-meteo.com when the user searches for a city. Both are declared in data_collection_permissions as locationInfo. Nothing else is sent.

The optional <all_urls> host permission is requested only when the user turns on "Adhan on the page" in the settings; the content script only draws an overlay and reads nothing from the page.

About the 3 innerHTML warnings: content-scripts/adhan.js assigns a constant SVG string (the close icon, `const X` in entrypoints/adhan.content.ts); no page or user data reaches it. The two in chunks/popup-*.js are React DOM's internal dangerouslySetInnerHTML handler; the extension never uses dangerouslySetInnerHTML.

To test quickly: open the popup, search "Tunis", and set the badge countdown to "Always" in the settings.
```
