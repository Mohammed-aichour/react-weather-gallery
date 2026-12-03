import axios from 'axios';

const BASE = 'https://restcountries.com/v3.1';

const MOROCCO_FALLBACK = {
  name: { common: 'Maroc', official: 'Royaume du Maroc' },
  flag: '🇲🇦',
  capital: ['Rabat'],
  region: 'Africa',
  subregion: 'Northern Africa',
  population: 37840044,
  area: 446550,
  languages: { ara: 'Arabe', ber: 'Amazigh' },
  currencies: {
    MAD: { name: 'Dirham marocain', symbol: 'DH' },
  },
};

export async function getMoroccoInfo() {
  try {
    const { data } = await axios.get(`${BASE}/alpha/MA`, { timeout: 10000 });
    const country = Array.isArray(data) ? data[0] : data;
    if (country && country.name) return country;
  } catch {
    // REST Countries endpoint may redirect without CORS headers; use verified fallback.
  }
  return MOROCCO_FALLBACK;
}
