import type { Lang } from './i18n'

/**
 * Text and timing for the in-page adhan overlay. Every Arabic line was checked against the
 * source named beside it. Spelling follows modern print (ي for the dotted ى, fatha on the lam
 * of لَا) where the hadith editions use the older Bulaq style; the words and vowels are the
 * source's. Lines marked "FR: own translation" are not from a published translation.
 */

/** One line of the overlay. Arabic UI shows only `ar`. */
export type Step = {
  ar: string
  translit?: string
  meaning?: string
  /** Where the text comes from, shown under hadith and verses. */
  ref?: string
  ms: number
}

type Line = { ar: string; translit?: string; en: string; fr: string }

// The adhan of Abdullah ibn Zayd: Sunan Abi Dawud 499 (4 opening takbirs, Fajr line from Abi
// Dawud 500, Abu Mahdhura). Meanings: EN common rendering, FR own translation.
const TAKBIR: Line = {
  ar: 'اللّٰهُ أَكْبَرُ ، اللّٰهُ أَكْبَرُ',
  translit: 'Allāhu akbar, Allāhu akbar',
  en: 'Allah is the Greatest, Allah is the Greatest',
  fr: 'Allah est le plus grand, Allah est le plus grand',
}
const SHAHADA: Line = {
  ar: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ',
  translit: 'Ash-hadu an lā ilāha illā-llāh',
  en: 'I bear witness that there is no god but Allah',
  fr: 'J’atteste qu’il n’y a de divinité qu’Allah',
}
const RASUL: Line = {
  ar: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللّٰهِ',
  translit: 'Ash-hadu anna Muḥammadan rasūlu-llāh',
  en: 'I bear witness that Muhammad is the Messenger of Allah',
  fr: 'J’atteste que Muhammad est le Messager d’Allah',
}
const SALAH: Line = {
  ar: 'حَيَّ عَلَى الصَّلَاةِ',
  translit: 'Ḥayya ʿalā-ṣ-ṣalāh',
  en: 'Come to prayer',
  fr: 'Venez à la prière',
}
const FALAH: Line = {
  ar: 'حَيَّ عَلَى الْفَلَاحِ',
  translit: 'Ḥayya ʿalā-l-falāḥ',
  en: 'Come to success',
  fr: 'Venez à la réussite',
}
// Fajr only: Sunan Abi Dawud 500 and 501, «فَإِنْ كَانَ صَلَاةَ الصُّبْحِ قُلْتَ».
const NAWM: Line = {
  ar: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
  translit: 'Aṣ-Ṣalātu khayrun mina-n-nawm',
  en: 'Prayer is better than sleep',
  fr: 'La prière est meilleure que le sommeil',
}
const TAHLIL: Line = {
  ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
  translit: 'Lā ilāha illā-llāh',
  en: 'There is no god but Allah',
  fr: 'Il n’y a de divinité qu’Allah',
}

/**
 * Maliki countries of the Maghreb open with two takbirs: Ibn Abi Zayd, al-Risala, «باب في
 * الأذان والإقامة»: «والأذان الله أكبر الله أكبر أشهد أن لا إله إلا الله…», after the adhan
 * Abu Mahdhura was taught (Sahih Muslim 379). The Risala's tarji' (the shahadas said first in a
 * low voice, then again aloud) is not shown: the overlay shows only the audible steps.
 */
export const MAGHREB = new Set(['TN', 'DZ', 'MA', 'LY', 'MR'])

/** Sahih al-Bukhari 614 (Jabir). Without «إنك لا تخلف الميعاد», a disputed addition. */
const DUA: Line = {
  ar: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
  // Own transliteration, after sunnah.com's.
  translit:
    'Allāhumma rabba hādhihi-d-daʿwati-t-tāmmah, wa-ṣ-ṣalāti-l-qāʾimah, āti Muḥammadan al-wasīlata wa-l-faḍīlah, wa-bʿath-hu maqāman maḥmūdan-il-ladhī waʿadtah',
  // sunnah.com's English, without its gloss "(perfect by not ascribing partners to You)".
  en: 'O Allah! Lord of this perfect call and of the regular prayer which is going to be established, give Muhammad the right of intercession and illustriousness, and resurrect him to the best and the highest place in Paradise that You promised him.',
  // FR: own translation.
  fr: 'Ô Allah, Seigneur de cet appel parfait et de la prière qui va être accomplie, accorde à Muhammad al-Wasîla et le mérite, et élève-le à la station louable que Tu lui as promise.',
}

type Quote = { ar: string; en: string; fr: string; ref: Record<Lang, string> }

/** Shown with their reference, never transliterated: they are read, not recited. */
export const HADITHS: Quote[] = [
  {
    // Sahih al-Bukhari 527 (Ibn Mas'ud); Sahih Muslim 85 has «أَفْضَلُ … لِوَقْتِهَا».
    ar: 'سَأَلْتُ النَّبِيَّ ﷺ: أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلَاةُ عَلَى وَقْتِهَا»',
    en: 'I asked the Prophet ﷺ, “Which deed is the dearest to Allah?” He replied, “To offer the prayers at their early stated fixed times.”',
    // FR: own translation.
    fr: 'J’ai demandé au Prophète ﷺ : « Quelle œuvre Allah aime-t-Il le plus ? » Il répondit : « La prière accomplie à son heure. »',
    ref: { en: 'Sahih al-Bukhari 527', fr: 'Sahih al-Bukhari 527', ar: 'صحيح البخاري 527' },
  },
  {
    // Sahih al-Bukhari 528 (Abu Hurayra); Sahih Muslim 667 is the same with small differences.
    // EN: sunnah.com, "(annuls)" dropped and "The Prophet (ﷺ) added" shortened to "He said".
    ar: '«أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ، يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْسًا، مَا تَقُولُ ذَلِكَ يُبْقِي مِنْ دَرَنِهِ؟» قَالُوا: لَا يُبْقِي مِنْ دَرَنِهِ شَيْئًا. قَالَ: «فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهَا الْخَطَايَا»',
    en: '“If there was a river at the door of anyone of you and he took a bath in it five times a day, would you notice any dirt on him?” They said, “Not a trace of dirt would be left.” He said, “That is the example of the five prayers with which Allah blots out evil deeds.”',
    // FR: own translation.
    fr: '« Si une rivière coulait à la porte de l’un d’entre vous et qu’il s’y lavait cinq fois par jour, lui resterait-il la moindre saleté ? » Ils dirent : « Il ne lui en resterait rien. » Il dit : « Il en est de même des cinq prières : par elles, Allah efface les péchés. »',
    ref: { en: 'Sahih al-Bukhari 528', fr: 'Sahih al-Bukhari 528', ar: 'صحيح البخاري 528' },
  },
  {
    // Sahih Muslim 384 (Abdullah ibn Amr), its first part.
    ar: '«إِذَا سَمِعْتُمُ الْمُؤَذِّنَ فَقُولُوا مِثْلَ مَا يَقُولُ، ثُمَّ صَلُّوا عَلَيَّ، فَإِنَّهُ مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا»',
    en: '“When you hear the Mu’adhdhin, repeat what he says, then invoke a blessing on me, for everyone who invokes a blessing on me will receive ten blessings from Allah.”',
    // FR: own translation.
    fr: '« Quand vous entendez le muezzin, répétez ce qu’il dit, puis priez sur moi, car celui qui prie sur moi une fois, Allah prie sur lui dix fois. »',
    ref: { en: 'Sahih Muslim 384', fr: 'Sahih Muslim 384', ar: 'صحيح مسلم 384' },
  },
  {
    // A verse, not a hadith: an-Nisa 4:103, end, quran.com (imlaei text). EN Sahih International,
    // FR Hamidullah, both via quran.com.
    ar: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
    en: 'Indeed, prayer has been decreed upon the believers a decree of specified times.',
    fr: 'La prière demeure, pour les croyants, une prescription, à des temps déterminés.',
    ref: { en: 'Qur’an, an-Nisa 4:103', fr: 'Coran, an-Nisâ’ 4:103', ar: 'سورة النساء، الآية 103' },
  },
]

export const DUA_MS = 9_000
export const HADITH_MS = 11_000
/** The adhan takes what is left of the badge's minute, each step held 3 to 3.5 s. */
const ADHAN_MS = 40_000
const stepMs = (n: number) => Math.round(Math.min(3_500, Math.max(3_000, ADHAN_MS / n)))

/** The adhan as shown, one entry per spoken repetition. */
export function adhanLines(fajr: boolean, country: string | null): Line[] {
  const opening = country && MAGHREB.has(country) ? [TAKBIR] : [TAKBIR, TAKBIR]
  return [
    ...opening,
    SHAHADA,
    SHAHADA,
    RASUL,
    RASUL,
    SALAH,
    SALAH,
    FALAH,
    FALAH,
    ...(fajr ? [NAWM, NAWM] : []),
    TAKBIR,
    TAHLIL,
  ]
}

/** Every line of one overlay: the adhan, the du'a, then hadith `hadith` of HADITHS. */
export function adhanSequence(o: {
  fajr: boolean
  country: string | null
  lang: Lang
  hadith: number
}): Step[] {
  const text = (l: Line | Quote) =>
    o.lang === 'ar'
      ? { ar: l.ar }
      : { ar: l.ar, ...('translit' in l && { translit: l.translit }), meaning: l[o.lang] }
  const adhan = adhanLines(o.fajr, o.country)
  const ms = stepMs(adhan.length)
  const quote = HADITHS[o.hadith % HADITHS.length] as Quote
  return [
    ...adhan.map((l) => ({ ...text(l), ms })),
    { ...text(DUA), ms: DUA_MS },
    { ...text(quote), ref: quote.ref[o.lang], ms: HADITH_MS },
  ]
}

/** The optional permission the overlay needs, asked for only when the setting is turned on. */
export const ALL_SITES = { origins: ['<all_urls>'] }

/** What the background sends the injected script. */
export type AdhanMessage = {
  type: 'awqat-adhan'
  lang: Lang
  title: string
  close: string
  steps: Step[]
}
