// Fallback when reverse geocoding fails: the browser's timezone still picks the right preset.
// shortcut: covers the preset countries plus large Muslim communities, extend on user reports.
const ZONES: Record<string, string> = {
  'Africa/Tunis': 'TN',
  'Africa/Algiers': 'DZ',
  'Africa/Casablanca': 'MA',
  'Africa/El_Aaiun': 'MA',
  'Africa/Cairo': 'EG',
  'Asia/Riyadh': 'SA',
  'Asia/Dubai': 'AE',
  'Asia/Qatar': 'QA',
  'Asia/Kuwait': 'KW',
  'Europe/Istanbul': 'TR',
  'Asia/Istanbul': 'TR',
  'Asia/Singapore': 'SG',
  'Asia/Tehran': 'IR',
  'Europe/London': 'GB',
  'Asia/Karachi': 'PK',
  'Asia/Kolkata': 'IN',
  'Asia/Calcutta': 'IN',
  'Asia/Dhaka': 'BD',
  'Asia/Kabul': 'AF',
  'Europe/Paris': 'FR',
  'Europe/Berlin': 'DE',
  'Europe/Brussels': 'BE',
  'Europe/Amsterdam': 'NL',
  'Asia/Jakarta': 'ID',
  'Asia/Pontianak': 'ID',
  'Asia/Makassar': 'ID',
  'Asia/Jayapura': 'ID',
  'Asia/Kuala_Lumpur': 'MY',
  'Asia/Kuching': 'MY',
}

const US = [
  'New_York',
  'Chicago',
  'Denver',
  'Los_Angeles',
  'Phoenix',
  'Anchorage',
  'Juneau',
  'Sitka',
  'Metlakatla',
  'Yakutat',
  'Nome',
  'Adak',
  'Boise',
  'Detroit',
  'Menominee',
  'Indiana/Indianapolis',
  'Indiana/Knox',
  'Indiana/Marengo',
  'Indiana/Petersburg',
  'Indiana/Tell_City',
  'Indiana/Vevay',
  'Indiana/Vincennes',
  'Indiana/Winamac',
  'Kentucky/Louisville',
  'Kentucky/Monticello',
  'North_Dakota/Beulah',
  'North_Dakota/Center',
  'North_Dakota/New_Salem',
]
const CA = [
  'Toronto',
  'Vancouver',
  'Edmonton',
  'Winnipeg',
  'Halifax',
  'St_Johns',
  'Regina',
  'Moncton',
  'Glace_Bay',
  'Goose_Bay',
  'Iqaluit',
  'Rankin_Inlet',
  'Resolute',
  'Cambridge_Bay',
  'Inuvik',
  'Whitehorse',
  'Dawson',
  'Dawson_Creek',
  'Fort_Nelson',
  'Creston',
  'Swift_Current',
  'Atikokan',
  'Blanc-Sablon',
]
for (const z of US) ZONES[`America/${z}`] = 'US'
ZONES['Pacific/Honolulu'] = 'US'
for (const z of CA) ZONES[`America/${z}`] = 'CA'

export function countryFromTimezone(tz: string): string | undefined {
  return ZONES[tz]
}

/**
 * The zone to hand to Intl. Morocco is on GMT all year since 20 Sep 2026 (decree 2.26.530), but
 * browsers with older tzdata (Firefox 157, Node 24) still apply GMT+1 to its zones.
 */
export const liveZone = (tz: string) =>
  tz === 'Africa/Casablanca' || tz === 'Africa/El_Aaiun' ? 'UTC' : tz
