import type { Messages } from './en'

const fr = {
  prayers: {
    fajr: 'Fajr',
    sunrise: 'Lever du soleil',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',
  },
  short: { fajr: 'Fajr', dhuhr: 'Dhr', asr: 'Asr', maghrib: 'Mgh', isha: 'Isha' },
  tooltip: (prayer: string, time: string) => `${prayer} à ${time}`,
  noLocation: 'Awqat : indiquez votre position',
  madhabs: { shafi: 'Standard (chaféite, malékite, hanbalite)', hanafi: 'Hanafite' },
  methods: {
    MuslimWorldLeague: 'Ligue islamique mondiale',
    Tunisia: 'Tunisie (ministère des Affaires religieuses)',
    Algeria: 'Algérie',
    Morocco: 'Maroc',
    Egyptian: 'Autorité générale égyptienne',
    UmmAlQura: 'Umm al-Qura (La Mecque)',
    Dubai: 'Dubaï',
    Qatar: 'Qatar',
    Kuwait: 'Koweït',
    Turkey: 'Turquie (Diyanet)',
    Singapore: 'Singapour',
    Tehran: 'Téhéran',
    NorthAmerica: 'ISNA (Amérique du Nord)',
    MoonsightingCommittee: 'Moonsighting Committee',
    Karachi: 'Karachi (Université des sciences islamiques)',
  },
} satisfies Messages

export default fr
