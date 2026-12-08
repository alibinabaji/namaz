export interface City {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export const CITIES: City[] = [
  { id: "tehran", name: "تهران", lat: 35.6892, lng: 51.389 },
  { id: "mashhad", name: "مشهد", lat: 36.297, lng: 59.6062 },
  { id: "isfahan", name: "اصفهان", lat: 32.6539, lng: 51.666 },
  { id: "karaj", name: "کرج", lat: 35.84, lng: 50.9391 },
  { id: "shiraz", name: "شیراز", lat: 29.5918, lng: 52.5837 },
  { id: "tabriz", name: "تبریز", lat: 38.08, lng: 46.2919 },
  { id: "qom", name: "قم", lat: 34.6416, lng: 50.8746 },
  { id: "ahvaz", name: "اهواز", lat: 31.3183, lng: 48.6706 },
  { id: "kermanshah", name: "کرمانشاه", lat: 34.3142, lng: 47.065 },
  { id: "urmia", name: "ارومیه", lat: 37.5527, lng: 45.0761 },
  { id: "rasht", name: "رشت", lat: 37.2682, lng: 49.5891 },
  { id: "zahedan", name: "زاهدان", lat: 29.4963, lng: 60.8629 },
  { id: "hamadan", name: "همدان", lat: 34.7992, lng: 48.5146 },
  { id: "kerman", name: "کرمان", lat: 30.2839, lng: 57.0834 },
  { id: "yazd", name: "یزد", lat: 31.8974, lng: 54.3569 },
  { id: "ardabil", name: "اردبیل", lat: 38.2498, lng: 48.2933 },
  { id: "bandarabbas", name: "بندرعباس", lat: 27.1832, lng: 56.2666 },
  { id: "arak", name: "اراک", lat: 34.0954, lng: 49.7013 },
  { id: "zanjan", name: "زنجان", lat: 36.6736, lng: 48.4787 },
  { id: "sanandaj", name: "سنندج", lat: 35.3219, lng: 46.9862 },
  { id: "qazvin", name: "قزوین", lat: 36.2797, lng: 50.0049 },
  { id: "khorramabad", name: "خرم‌آباد", lat: 33.4878, lng: 48.3558 },
  { id: "gorgan", name: "گرگان", lat: 36.8456, lng: 54.4393 },
  { id: "sari", name: "ساری", lat: 36.5633, lng: 53.0601 },
  { id: "shahrekord", name: "شهرکرد", lat: 32.3256, lng: 50.8644 },
  { id: "birjand", name: "بیرجند", lat: 32.8663, lng: 59.2211 },
  { id: "bojnurd", name: "بجنورد", lat: 37.475, lng: 57.329 },
  { id: "bushehr", name: "بوشهر", lat: 28.9234, lng: 50.8203 },
  { id: "ilam", name: "ایلام", lat: 33.6374, lng: 46.4227 },
  { id: "semnan", name: "سمنان", lat: 35.5769, lng: 53.392 },
  { id: "yasuj", name: "یاسوج", lat: 30.6684, lng: 51.588 },
  { id: "kashan", name: "کاشان", lat: 33.985, lng: 51.41 },
  { id: "neyshabur", name: "نیشابور", lat: 36.214, lng: 58.7961 },
  { id: "sabzevar", name: "سبزوار", lat: 36.2126, lng: 57.6819 },
  { id: "dezful", name: "دزفول", lat: 32.3811, lng: 48.4058 },
  { id: "abadan", name: "آبادان", lat: 30.3473, lng: 48.2934 },
  { id: "kish", name: "کیش", lat: 26.5325, lng: 53.98 },
  { id: "qeshm", name: "قشم", lat: 26.9581, lng: 56.2719 },
  { id: "amol", name: "آمل", lat: 36.4697, lng: 52.3507 },
  { id: "babol", name: "بابل", lat: 36.5511, lng: 52.6789 },
  { id: "borujerd", name: "بروجرد", lat: 33.8973, lng: 48.7516 },
  { id: "malayer", name: "ملایر", lat: 34.2969, lng: 48.8235 },
  { id: "saveh", name: "ساوه", lat: 35.0213, lng: 50.3566 },
  { id: "varamin", name: "ورامین", lat: 35.3242, lng: 51.6457 },
  { id: "najafabad", name: "نجف‌آباد", lat: 32.6324, lng: 51.367 },
  { id: "maragheh", name: "مراغه", lat: 37.3891, lng: 46.2378 },
  { id: "khoy", name: "خوی", lat: 38.5503, lng: 44.9521 },
  { id: "lahijan", name: "لاهیجان", lat: 37.2072, lng: 50.004 },
  { id: "chalus", name: "چالوس", lat: 36.655, lng: 51.4204 },
  { id: "nowshahr", name: "نوشهر", lat: 36.649, lng: 51.4962 },
  { id: "ramsar", name: "رامسر", lat: 36.9031, lng: 50.6583 },
  { id: "shahrud", name: "شاهرود", lat: 36.4182, lng: 54.9763 },
  { id: "quchan", name: "قوچان", lat: 37.106, lng: 58.5095 },
  { id: "torbat", name: "تربت حیدریه", lat: 35.2739, lng: 59.2195 },
  { id: "gonabad", name: "گناباد", lat: 34.3528, lng: 58.6836 },
  { id: "rafsanjan", name: "رفسنجان", lat: 30.4067, lng: 55.9939 },
  { id: "sirjan", name: "سیرجان", lat: 29.4514, lng: 55.6809 },
  { id: "bam", name: "بم", lat: 29.1063, lng: 58.357 },
  { id: "chabahar", name: "چابهار", lat: 25.2919, lng: 60.643 },
  { id: "zabol", name: "زابل", lat: 31.0287, lng: 61.5012 },
  { id: "jahrom", name: "جهرم", lat: 28.5, lng: 53.56 },
  { id: "lar", name: "لار", lat: 27.6834, lng: 54.3417 },
  { id: "kazerun", name: "کازرون", lat: 29.6195, lng: 51.6541 },
  { id: "marvdasht", name: "مرودشت", lat: 29.8742, lng: 52.8025 },
  { id: "khorramshahr", name: "خرمشهر", lat: 30.4256, lng: 48.1891 },
  { id: "andimeshk", name: "اندیمشک", lat: 32.46, lng: 48.359 },
  { id: "behbahan", name: "بهبهان", lat: 30.5959, lng: 50.2417 },
  { id: "shushtar", name: "شوشتر", lat: 32.0455, lng: 48.8567 },
  { id: "mahabad", name: "مهاباد", lat: 36.7631, lng: 45.7222 },
  { id: "astara", name: "آستارا", lat: 38.4291, lng: 48.872 },
  { id: "qaemshahr", name: "قائم‌شهر", lat: 36.4631, lng: 52.8601 },
  { id: "damghan", name: "دامغان", lat: 36.1683, lng: 54.348 },
  { id: "kashmar", name: "کاشمر", lat: 35.2383, lng: 58.4656 },
  { id: "bandarlengeh", name: "بندر لنگه", lat: 26.5581, lng: 54.8806 },
  { id: "esfarayen", name: "اسفراین", lat: 37.0765, lng: 57.5101 },
  { id: "iranshahr", name: "ایرانشهر", lat: 27.2024, lng: 60.6848 },
];

function normalize(value: string): string {
  return value.replace(/[يی]/g, "ی").replace(/[كک]/g, "ک").replace(/[\u200c\s]/g, "");
}

export function cityById(id: string | null | undefined): City {
  return CITIES.find((c) => c.id === id) ?? CITIES[0];
}

export function searchCities(query: string): City[] {
  const q = normalize(query.trim());
  if (!q) return CITIES;
  return CITIES.filter((city) => normalize(city.name).includes(q));
}
