/**
 * Convert a number to Hebrew letters (Gematria)
 * @param {number} num - Number to convert (1-999)
 * @returns {string} - Hebrew representation with geresh (') or gershayim (")
 */
export const toHebrewNumber = (num) => {
  if (num < 1 || num > 999) return num.toString();

  const ones = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
  const tens = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
  const hundreds = ['', 'ק', 'ר', 'ש', 'ת'];

  // Special cases for 15 and 16 (avoid using God's name)
  if (num === 15) return 'ט״ו';
  if (num === 16) return 'ט״ז';

  let result = '';

  // Hundreds
  const h = Math.floor(num / 100);
  if (h > 0) {
    // Special case for 400, 500, 600, 700, 800, 900
    if (h >= 5) {
      result += hundreds[4]; // ת
      result += hundreds[h - 4]; // Add remaining hundreds
    } else {
      result += hundreds[h];
    }
  }

  // Tens and ones
  const remainder = num % 100;
  const t = Math.floor(remainder / 10);
  const o = remainder % 10;

  result += tens[t];
  result += ones[o];

  // Add geresh (') for single letter or gershayim (") before last letter
  if (result.length === 1) {
    result += '׳'; // geresh
  } else if (result.length > 1) {
    // Insert gershayim before the last character
    result = result.slice(0, -1) + '״' + result.slice(-1);
  }

  return result;
};

/**
 * Get the chapter name in Hebrew (e.g., "פרק א׳", "פרק קנ״ו")
 * @param {number} chapterNum - Chapter number
 * @returns {string} - Full chapter name in Hebrew
 */
export const getHebrewChapterName = (chapterNum) => {
  return `פרק ${toHebrewNumber(chapterNum)}`;
};

/**
 * Traditional division of Tehilim into 30 days of the month
 * Based on the common custom to complete all 150 chapters each month
 */
const DAILY_TEHILIM_DIVISION = {
  1: { start: 1, end: 9 },
  2: { start: 10, end: 17 },
  3: { start: 18, end: 22 },
  4: { start: 23, end: 28 },
  5: { start: 29, end: 34 },
  6: { start: 35, end: 38 },
  7: { start: 39, end: 43 },
  8: { start: 44, end: 48 },
  9: { start: 49, end: 54 },
  10: { start: 55, end: 59 },
  11: { start: 60, end: 65 },
  12: { start: 66, end: 68 },
  13: { start: 69, end: 71 },
  14: { start: 72, end: 76 },
  15: { start: 77, end: 78 },
  16: { start: 79, end: 82 },
  17: { start: 83, end: 87 },
  18: { start: 88, end: 89 },
  19: { start: 90, end: 96 },
  20: { start: 97, end: 103 },
  21: { start: 104, end: 105 },
  22: { start: 106, end: 107 },
  23: { start: 108, end: 112 },
  24: { start: 113, end: 118 },
  25: { start: 119, end: 119 },
  26: { start: 120, end: 134 },
  27: { start: 135, end: 139 },
  28: { start: 140, end: 144 },
  29: { start: 145, end: 150 },
  30: { start: 145, end: 150 }
};

/**
 * Get today's daily Tehilim chapter range based on the day of the month
 * @returns {Object} - { start: number, end: number } - Range of chapters for today
 */
export const getTodaysDailyChapter = () => {
  const today = new Date();
  let dayOfMonth = today.getDate(); // 1-31

  // If it's day 31, use day 30 division
  if (dayOfMonth > 30) {
    dayOfMonth = 30;
  }

  return DAILY_TEHILIM_DIVISION[dayOfMonth];
};

/**
 * Get the chapters for Tikkun HaKlali (The General Remedy)
 * These are the 10 chapters established by Rabbi Nachman of Breslov
 * @returns {Array<number>} - Array of chapter numbers
 */
export const getTikkunHaKlaliChapters = () => {
  return [16, 32, 41, 42, 59, 77, 90, 105, 137, 150];
};

/**
 * Get Hebrew names for Tikkun HaKlali chapters
 * @returns {Array<string>} - Array of chapter names in Hebrew
 */
export const getTikkunHaKlaliHebrewNames = () => {
  return getTikkunHaKlaliChapters().map(ch => toHebrewNumber(ch));
};