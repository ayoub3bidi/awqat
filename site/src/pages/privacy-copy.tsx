import type { ReactNode } from 'react'
import { REPO_URL } from '../i18n'
import type { Lang } from '../i18n/types'

export const CONTACT_EMAIL = 'contact@ayoub3bidi.me'
const nb = '\u202f'

export type PrivacyCopy = {
  title: string
  updated: string
  shortTitle: string
  short: string
  storesTitle: string
  storesIntro: string
  storesItems: string[]
  storesSync: string
  leavesTitle: string
  leavesItems: [ReactNode, ReactNode]
  leavesIp: string
  neverTitle: string
  neverItems: string[]
  permsTitle: string
  perms: {
    storage: string
    alarms: string
    geolocation: string
    notifications: string
    scripting: string
  }
  deleteTitle: string
  deleteBody: string
  contactTitle: string
  contactBody: ReactNode
}

const ext = (url: string, label: string) => (
  <a href={url} className="text-accent underline">
    {label}
  </a>
)
const BDC = ext('https://www.bigdatacloud.com', 'BigDataCloud')
const OM = ext('https://open-meteo.com', 'Open-Meteo')
const mail = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline" dir="ltr">
    {CONTACT_EMAIL}
  </a>
)

export const privacyCopy: Record<Lang, PrivacyCopy> = {
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 5 December 2026',
    shortTitle: 'The short version',
    short:
      'Awqat has no account, no analytics, no ads and no server of its own. Prayer times are computed on your device. Two things can leave it: your coordinates when you ask Awqat to detect your city, and the text you type when you search for one.',
    storesTitle: 'What Awqat stores',
    storesIntro: 'Awqat keeps these in your browser’s extension storage:',
    storesItems: [
      'Your location: latitude, longitude, city name, country and time zone.',
      'Your settings: calculation method, Asr time, minute adjustments, Hijri date adjustment, glow, notifications, adhan on the page, badge countdown, theme and language.',
      'On this device only, not synced: whether you closed the “pin Awqat” hint, and the badge state while it glows.',
    ],
    storesSync:
      'Awqat uses the browser’s sync storage. If you’re signed in to Chrome or Firefox with sync turned on, your browser copies these settings to your other devices through your Google or Mozilla account. That copy is handled by your browser. Awqat never sees it.',
    leavesTitle: 'What leaves your device',
    leavesItems: [
      <>
        <strong className="font-semibold">
          Your coordinates, once, when you tap “Use my location”.
        </strong>{' '}
        Awqat sends them to {BDC} to get the name of your city. It only happens when you tap the
        button, never in the background.
      </>,
      <>
        <strong className="font-semibold">The text you type when you search for a city.</strong>{' '}
        Awqat sends it to {OM} to list matching places.
      </>,
    ],
    leavesIp:
      'Like any web request, these services also see your IP address. Awqat sends no identifier and no cookies with them. Their own privacy policies apply to what they receive.',
    neverTitle: 'What Awqat never does',
    neverItems: [
      'It doesn’t collect analytics or usage data.',
      'It doesn’t show ads or track you across websites.',
      'It doesn’t read the pages you visit.',
      'It doesn’t sell or share your data. The developer receives none of it.',
    ],
    permsTitle: 'Why Awqat asks for these permissions',
    perms: {
      storage: 'To remember your location and settings.',
      alarms: 'To update the countdown every minute and glow at prayer time.',
      geolocation: 'To find where you are, only when you tap “Use my location”.',
      notifications:
        'To show a notification at prayer time. You can turn it off in the settings. It is shown by your system and nothing is sent anywhere.',
      scripting:
        'To draw the adhan over the tab you’re on at prayer time, if you turn on “Adhan on the page”. Only then does Awqat ask for access to all sites, and it uses it only to draw the overlay: nothing on the page is read or sent. Turn the setting off and the access is given back.',
    },
    deleteTitle: 'Deleting your data',
    deleteBody:
      'Remove Awqat from your browser and the browser deletes everything Awqat stored. Nothing else to ask for: Awqat keeps no copy anywhere.',
    contactTitle: 'Changes and contact',
    contactBody: (
      <>
        If this policy changes, the date at the top changes too, and every edit is visible in the{' '}
        {ext(REPO_URL, 'GitHub history')}. Questions: open an issue on GitHub or write to {mail}.
      </>
    ),
  },

  fr: {
    title: 'Politique de confidentialité',
    updated: `Dernière mise à jour${nb}: 5 décembre 2026`,
    shortTitle: 'En bref',
    short: `Awqat n’a ni compte, ni statistiques, ni publicité, ni serveur à lui. Les horaires de prière sont calculés sur votre appareil. Deux choses peuvent en sortir${nb}: vos coordonnées quand vous demandez à Awqat de trouver votre ville, et le texte que vous tapez quand vous en cherchez une.`,
    storesTitle: 'Ce qu’Awqat enregistre',
    storesIntro: `Awqat conserve ces informations dans le stockage d’extension de votre navigateur${nb}:`,
    storesItems: [
      `Votre position${nb}: latitude, longitude, nom de la ville, pays et fuseau horaire.`,
      `Vos réglages${nb}: méthode de calcul, heure d’Asr, ajustements en minutes, ajustement de la date hégirienne, illumination, notifications, adhan sur la page, compte à rebours du badge, thème et langue.`,
      `Sur cet appareil uniquement, sans synchronisation${nb}: si vous avez fermé le conseil «${nb}épingler Awqat${nb}», et l’état du badge pendant qu’il s’illumine.`,
    ],
    storesSync:
      'Awqat utilise le stockage synchronisé du navigateur. Si vous êtes connecté à Chrome ou Firefox avec la synchronisation activée, votre navigateur copie ces réglages sur vos autres appareils via votre compte Google ou Mozilla. Cette copie est gérée par votre navigateur. Awqat n’y a jamais accès.',
    leavesTitle: 'Ce qui quitte votre appareil',
    leavesItems: [
      <>
        <strong className="font-semibold">
          Vos coordonnées, une seule fois, quand vous touchez «{nb}Utiliser ma position{nb}».
        </strong>{' '}
        Awqat les envoie à {BDC} pour obtenir le nom de votre ville. Cela n’arrive que lorsque vous
        touchez le bouton, jamais en arrière-plan.
      </>,
      <>
        <strong className="font-semibold">
          Le texte que vous tapez quand vous cherchez une ville.
        </strong>{' '}
        Awqat l’envoie à {OM} pour lister les lieux correspondants.
      </>,
    ],
    leavesIp:
      'Comme pour toute requête web, ces services voient aussi votre adresse IP. Awqat n’envoie ni identifiant ni cookie avec ces requêtes. Leurs propres politiques de confidentialité s’appliquent à ce qu’ils reçoivent.',
    neverTitle: 'Ce qu’Awqat ne fait jamais',
    neverItems: [
      'Il ne collecte ni statistiques ni données d’utilisation.',
      'Il n’affiche pas de publicité et ne vous suit pas d’un site à l’autre.',
      'Il ne lit pas les pages que vous visitez.',
      'Il ne vend ni ne partage vos données. Le développeur n’en reçoit aucune.',
    ],
    permsTitle: 'Pourquoi Awqat demande ces autorisations',
    perms: {
      storage: 'Pour mémoriser votre position et vos réglages.',
      alarms:
        'Pour mettre à jour le compte à rebours chaque minute et s’illuminer à l’heure de la prière.',
      geolocation: `Pour savoir où vous êtes, uniquement quand vous touchez «${nb}Utiliser ma position${nb}».`,
      notifications:
        'Pour afficher une notification à l’heure de la prière. Vous pouvez la désactiver dans les réglages. Elle est affichée par votre système et rien n’est envoyé.',
      scripting: `Pour afficher l’adhan sur l’onglet ouvert à l’heure de la prière, si vous activez «${nb}Adhan sur la page${nb}». Awqat ne demande l’accès à tous les sites qu’à ce moment-là, et ne s’en sert que pour afficher l’adhan${nb}: rien sur la page n’est lu ni envoyé. Désactivez le réglage et l’accès est rendu.`,
    },
    deleteTitle: 'Supprimer vos données',
    deleteBody: `Retirez Awqat de votre navigateur et celui-ci efface tout ce qu’Awqat avait enregistré. Rien d’autre à demander${nb}: Awqat n’en garde aucune copie.`,
    contactTitle: 'Modifications et contact',
    contactBody: (
      <>
        Si cette politique change, la date en haut de page change aussi, et chaque modification est
        visible dans l’{ext(REPO_URL, 'historique GitHub')}. Une question{nb}? Ouvrez une issue sur
        GitHub ou écrivez à {mail}.
      </>
    ),
  },

  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: 5 ديسمبر 2026',
    shortTitle: 'باختصار',
    short:
      'لا يملك «أوقات» حسابًا، ولا أدوات تتبّع، ولا إعلانات، ولا خادمًا خاصًا به. تُحسب مواقيت الصلاة على جهازك. أمران فقط قد يغادرانه: إحداثياتك عندما تطلب من «أوقات» تحديد مدينتك، والنص الذي تكتبه عند البحث عن مدينة.',
    storesTitle: 'ما الذي يحفظه «أوقات»',
    storesIntro: 'يحتفظ «أوقات» بما يلي في مساحة تخزين الإضافات في متصفحك:',
    storesItems: [
      'موقعك: خط العرض، خط الطول، اسم المدينة، البلد والمنطقة الزمنية.',
      'إعداداتك: طريقة الحساب، وقت العصر، تعديلات الدقائق، تعديل التاريخ الهجري، التوهّج، الإشعارات، الأذان على الصفحة، العدّ التنازلي في الشارة، المظهر واللغة.',
      'على هذا الجهاز فقط، دون مزامنة: هل أغلقت تلميح «ثبّت أوقات»، وحالة الشارة أثناء توهّجها.',
    ],
    storesSync:
      'يستعمل «أوقات» التخزين المتزامن في المتصفح. إن كنت مسجّلًا الدخول في Chrome أو Firefox مع تفعيل المزامنة، ينسخ متصفحك هذه الإعدادات إلى أجهزتك الأخرى عبر حسابك في Google أو Mozilla. يتولّى متصفحك هذه النسخة، ولا يطّلع عليها «أوقات» أبدًا.',
    leavesTitle: 'ما الذي يغادر جهازك',
    leavesItems: [
      <>
        <strong className="font-semibold">
          إحداثياتك، مرة واحدة، عند الضغط على «استعمل موقعي».
        </strong>{' '}
        يرسلها «أوقات» إلى {BDC} لمعرفة اسم مدينتك. لا يحدث ذلك إلا عند الضغط على الزر، ولا يحدث
        أبدًا في الخلفية.
      </>,
      <>
        <strong className="font-semibold">النص الذي تكتبه عند البحث عن مدينة.</strong> يرسله «أوقات»
        إلى {OM} لعرض الأماكن المطابقة.
      </>,
    ],
    leavesIp:
      'كأي طلب على الويب، ترى هذه الخدمات عنوان IP الخاص بك أيضًا. لا يرسل «أوقات» معها أي مُعرّف ولا ملفات تعريف الارتباط. وتنطبق سياسات الخصوصية الخاصة بها على ما تتلقّاه.',
    neverTitle: 'ما لا يفعله «أوقات» أبدًا',
    neverItems: [
      'لا يجمع إحصاءات ولا بيانات استخدام.',
      'لا يعرض إعلانات ولا يتتبّعك عبر المواقع.',
      'لا يقرأ الصفحات التي تزورها.',
      'لا يبيع بياناتك ولا يشاركها. لا يتلقّى المطوّر شيئًا منها.',
    ],
    permsTitle: 'لماذا يطلب «أوقات» هذه الأذونات',
    perms: {
      storage: 'لتذكّر موقعك وإعداداتك.',
      alarms: 'لتحديث العدّ التنازلي كل دقيقة والتوهّج عند وقت الصلاة.',
      geolocation: 'لمعرفة مكانك، فقط عند الضغط على «استعمل موقعي».',
      notifications:
        'لعرض إشعار عند وقت الصلاة. يمكنك إيقافه من الإعدادات. يعرضه نظامك ولا يُرسَل أي شيء.',
      scripting:
        'لعرض الأذان فوق الصفحة المفتوحة عند وقت الصلاة، إن فعّلت «الأذان على الصفحة». لا يطلب «أوقات» الوصول إلى كل المواقع إلا عندها، ولا يستعمله إلا لعرض الأذان: لا يُقرأ شيء من الصفحة ولا يُرسَل. أوقف الإعداد ويُسحب هذا الوصول.',
    },
    deleteTitle: 'حذف بياناتك',
    deleteBody:
      'أزِل «أوقات» من متصفحك وسيحذف المتصفح كل ما خزّنه. لا شيء آخر تحتاج إلى طلبه: لا يحتفظ «أوقات» بأي نسخة في أي مكان.',
    contactTitle: 'التغييرات والتواصل',
    contactBody: (
      <>
        إذا تغيّرت هذه السياسة، يتغيّر التاريخ في أعلى الصفحة أيضًا، وكل تعديل ظاهر في{' '}
        {ext(REPO_URL, 'سجلّ GitHub')}. لأي سؤال: افتح بلاغًا (issue) على GitHub أو اكتب إلى {mail}.
      </>
    ),
  },
}
