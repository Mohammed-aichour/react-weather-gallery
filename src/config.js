const PLACEHOLDER_PIX = 'VOTRE_CLE_PIXABAY';
const PLACEHOLDER_OW = 'VOTRE_APPID_OPENWEATHER';

export const PIXABAY_KEY =
  process.env.REACT_APP_PIXABAY_KEY ?? PLACEHOLDER_PIX;
export const OPENWEATHER_ID =
  process.env.REACT_APP_OPENWEATHER_ID ?? PLACEHOLDER_OW;
export const PER_PAGE = 12;

export const MOROCCAN_CITIES = [
  'Casablanca',
  'Rabat',
  'Marrakech',
  'Fès',
  'Tanger',
  'Agadir',
  'Meknès',
  'Oujda',
  'Essaouira',
  'Chefchaouen',
];

const CITY_ALIASES = {
  fes: 'Fes',
  fès: 'Fes',
  fez: 'Fes',
  meknes: 'Meknes',
  meknès: 'Meknes',
  marrakesh: 'Marrakech',
  casablanca: 'Casablanca',
  rabat: 'Rabat',
  tanger: 'Tanger',
  tangier: 'Tanger',
  agadir: 'Agadir',
  oujda: 'Oujda',
  essaouira: 'Essaouira',
  chefchaouen: 'Chefchaouen',
};

/** Normalise le nom de ville pour les APIs météo / géocodage. */
export function normalizeCityForWeather(input) {
  const raw = String(input ?? '')
    .trim()
    .replace(/,MA$/i, '')
    .trim();
  if (!raw) return '';
  const key = raw
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();
  return CITY_ALIASES[key] ?? raw;
}

/** Sujets culture + requête photo + image de secours Wikimedia. */
export const CULTURE_TOPIC_PHOTOS = [
  { topic: 'Cuisine marocaine', query: 'tajine cuisine maroc', fallbackId: 'wm-the' },
  { topic: 'Architecture marocaine', query: 'riad architecture maroc', fallbackId: 'wm-marrakech' },
  { topic: 'Médina de Fès', query: 'medina Fes Morocco', fallbackId: 'wm-fes' },
  { topic: 'Artisanat marocain', query: 'artisanat maroc souk', fallbackId: 'wm-fes' },
  { topic: 'Musique marocaine', query: 'musique gnawa maroc', fallbackId: 'wm-essaouira' },
  { topic: 'Festival de Fès', query: 'Fes festival maroc', fallbackId: 'wm-fes' },
  { topic: 'Zellige', query: 'zellige maroc', fallbackId: 'wm-marrakech' },
  { topic: 'Hammam', query: 'hammam maroc', fallbackId: 'wm-fes' },
  { topic: 'Thé à la menthe', query: 'mint tea morocco', fallbackId: 'wm-the' },
  { topic: 'Souk marocain', query: 'souk maroc', fallbackId: 'wm-marrakech' },
];

export const CULTURE_TOPICS = [
  'Cuisine marocaine',
  'Architecture marocaine',
  'Médina de Fès',
  'Artisanat marocain',
  'Musique marocaine',
  'Festival de Fès',
  'Zellige',
  'Hammam',
  'Thé à la menthe',
  'Souk marocain',
];

export const GALLERY_THEMES = [
  'Maroc paysage',
  'Médina Marrakech',
  'Atlas Maroc',
  'Sahara Maroc',
  'Port Essaouira',
  'Chefchaouen bleu',
];

export const HOME_PHOTO_COUNT = 8;

/** Images Wikimedia (sans clé API) pour l’accueil si Pixabay est indisponible. */
export const HOME_FALLBACK_PHOTOS = [
  {
    id: 'wm-chefchaouen',
    tags: 'Chefchaouen, Maroc',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/CHEFCHAOUEN_KASBAH.jpg/330px-CHEFCHAOUEN_KASBAH.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/CHEFCHAOUEN_KASBAH.jpg/960px-CHEFCHAOUEN_KASBAH.jpg',
  },
  {
    id: 'wm-marrakech',
    tags: 'Marrakech, Koutoubia',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Kutubiyya_Mosque%2C_2010.jpg/330px-Kutubiyya_Mosque%2C_2010.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Kutubiyya_Mosque%2C_2010.jpg/960px-Kutubiyya_Mosque%2C_2010.jpg',
  },
  {
    id: 'wm-sahara',
    tags: 'Sahara, Merzouga',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Erg_Chebbi_pano.jpg/330px-Erg_Chebbi_pano.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Erg_Chebbi_pano.jpg/960px-Erg_Chebbi_pano.jpg',
  },
  {
    id: 'wm-casablanca',
    tags: 'Casablanca, Mosquée Hassan II',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/fr/thumb/f/fc/Mosqu%C3%A9e_Hassan_II_-_2016-04-13.jpg/330px-Mosqu%C3%A9e_Hassan_II_-_2016-04-13.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/fr/thumb/f/fc/Mosqu%C3%A9e_Hassan_II_-_2016-04-13.jpg/960px-Mosqu%C3%A9e_Hassan_II_-_2016-04-13.jpg',
  },
  {
    id: 'wm-fes',
    tags: 'Fès, médina',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/University_karaouiyine_fes.jpg/330px-University_karaouiyine_fes.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/University_karaouiyine_fes.jpg/960px-University_karaouiyine_fes.jpg',
  },
  {
    id: 'wm-essaouira',
    tags: 'Essaouira, port',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Essaouira_Atlantic.jpg/330px-Essaouira_Atlantic.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Essaouira_Atlantic.jpg/960px-Essaouira_Atlantic.jpg',
  },
  {
    id: 'wm-atlas',
    tags: 'Atlas, montagnes',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Les_monts_Atlas.png/330px-Les_monts_Atlas.png',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Les_monts_Atlas.png/960px-Les_monts_Atlas.png',
  },
  {
    id: 'wm-the',
    tags: 'Thé à la menthe, Maroc',
    webformatURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Moroccan_cups_of_tea_with_ment.jpg/330px-Moroccan_cups_of_tea_with_ment.jpg',
    largeImageURL:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Moroccan_cups_of_tea_with_ment.jpg/960px-Moroccan_cups_of_tea_with_ment.jpg',
  },
];

/** True si la clé ressemble à une vraie valeur (pas le placeholder du dépôt). */
export function isOpenWeatherConfigured() {
  const v = String(OPENWEATHER_ID ?? '').trim();
  return v.length > 0 && v !== PLACEHOLDER_OW && !/^VOTRE_/i.test(v);
}

export function isPixabayConfigured() {
  const v = String(PIXABAY_KEY ?? '').trim();
  return v.length > 0 && v !== PLACEHOLDER_PIX && !/^VOTRE_/i.test(v);
}