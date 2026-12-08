import { CalculationMethod, Coordinates, PrayerTimes, SunnahTimes } from "adhan";
import type { City } from "./cities";
import type { PrayerKey } from "./types";

export interface DayTimes {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  sunset: Date;
  maghrib: Date;
  isha: Date;
  midnight: Date;
}

export function buildTimes(city: City, date = new Date()): DayTimes {
  const coordinates = new Coordinates(city.lat, city.lng);
  const params = CalculationMethod.Tehran();
  const prayer = new PrayerTimes(coordinates, date, params);
  const sunnah = new SunnahTimes(prayer);
  return {
    fajr: prayer.fajr,
    sunrise: prayer.sunrise,
    dhuhr: prayer.dhuhr,
    asr: prayer.asr,
    sunset: prayer.sunset,
    maghrib: prayer.maghrib,
    isha: prayer.isha,
    midnight: sunnah.middleOfTheNight,
  };
}

export const STRIP_SLOTS: { key: keyof DayTimes; title: string }[] = [
  { key: "fajr", title: "صبح" },
  { key: "sunrise", title: "طلوع" },
  { key: "dhuhr", title: "ظهر" },
  { key: "asr", title: "عصر" },
  { key: "maghrib", title: "مغرب" },
  { key: "isha", title: "عشا" },
];

export function prayerTime(times: DayTimes, key: PrayerKey): Date {
  return times[key];
}
