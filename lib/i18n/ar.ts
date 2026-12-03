import type { Messages } from './en'

const ar = {
  prayers: {
    fajr: 'الفجر',
    sunrise: 'الشروق',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
  },
  short: { fajr: 'فجر', dhuhr: 'ظهر', asr: 'عصر', maghrib: 'مغرب', isha: 'عشاء' },
  tooltip: (prayer: string, time: string) => `${prayer} على ${time}`,
  noLocation: 'أوقات: حدّد موقعك',
  madhabs: { shafi: 'الجمهور (الشافعي، المالكي، الحنبلي)', hanafi: 'الحنفي' },
  methods: {
    MuslimWorldLeague: 'رابطة العالم الإسلامي',
    Tunisia: 'تونس (وزارة الشؤون الدينية)',
    Algeria: 'الجزائر',
    Morocco: 'المغرب',
    Egyptian: 'الهيئة المصرية العامة للمساحة',
    UmmAlQura: 'أم القرى (مكة المكرمة)',
    Dubai: 'دبي',
    Qatar: 'قطر',
    Kuwait: 'الكويت',
    Turkey: 'تركيا (رئاسة الشؤون الدينية)',
    Singapore: 'سنغافورة',
    Tehran: 'طهران',
    NorthAmerica: 'الجمعية الإسلامية لأمريكا الشمالية',
    MoonsightingCommittee: 'لجنة رؤية الهلال',
    Karachi: 'كراتشي (جامعة العلوم الإسلامية)',
  },
} satisfies Messages

export default ar
