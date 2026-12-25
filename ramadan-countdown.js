/**
 * Ramadan Countdown Calculator
 * Author: adoxalim
 * Repo: https://github.com/adoxalim/ramadan-countdown
 *
 * Usage:
 *   <script src="https://raw.githubusercontent.com/adoxalim/ramadan-countdown/main/ramadan-countdown.js"></script>
 *   <script>
 *     const result = RamadanCountdown.getRamadanCountdown();
 *     console.log(result.daysRemaining);
 *   </script>
 */

(function (global) {
  'use strict';

  // Estimated Gregorian dates for 1st of Ramadan (may vary by ±1 day depending on moon sighting)
  const RAMADAN_DATES = {
    2024: '2024-03-11',
    2025: '2025-03-01',
    2026: '2026-02-18',
    2027: '2027-02-08',
    2028: '2028-01-28',
    2029: '2029-01-16',
    2030: '2030-01-06',
    2031: '2031-12-25',
    2032: '2032-12-14',
    2033: '2033-12-03',
    2034: '2034-11-22',
    2035: '2035-11-11'
  };

  const ONE_DAY_MS = 1000 * 60 * 60 * 24;
  const RAMADAN_DURATION_DAYS = 30;

  /**
   * Get the start date of Ramadan for a given Gregorian year.
   * @param {number} year
   * @returns {Date}
   */
  function getRamadanStartDate(year) {
    if (RAMADAN_DATES[year]) {
      return new Date(RAMADAN_DATES[year] + 'T00:00:00');
    }
    // Fallback estimation: Ramadan shifts ~11 days earlier each Gregorian year.
    const baseYear = 2024;
    const baseDate = new Date('2024-03-11T00:00:00');
    const yearsDiff = year - baseYear;
    const estimated = new Date(baseDate);
    estimated.setDate(estimated.getDate() - yearsDiff * 11);
    return estimated;
  }

  /**
   * Get the countdown to the next Ramadan.
   * @param {Date} [fromDate] - optional reference date (defaults to now)
   * @returns {{
   *   daysRemaining: number,
   *   ramadanDate: Date,
   *   isRamadan: boolean,
   *   dayOfRamadan: number|null,
   *   ramadanYear: number,
   *   message: string
   * }}
   */
  function getRamadanCountdown(fromDate) {
    const now = fromDate || new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let year = today.getFullYear();
    let ramadanStart = getRamadanStartDate(year);
    let ramadanEnd = new Date(ramadanStart);
    ramadanEnd.setDate(ramadanEnd.getDate() + RAMADAN_DURATION_DAYS);

    // Currently inside Ramadan?
    if (today >= ramadanStart && today < ramadanEnd) {
      const dayOfRamadan =
        Math.floor((today - ramadanStart) / ONE_DAY_MS) + 1;
      return {
        daysRemaining: 0,
        ramadanDate: ramadanStart,
        isRamadan: true,
        dayOfRamadan: dayOfRamadan,
        ramadanYear: year,
        message: `Ramadan Mubarak! Day ${dayOfRamadan} of Ramadan ${year}.`
      };
    }

    // Ramadan already over this year? Move to next year.
    if (today >= ramadanEnd) {
      year += 1;
      ramadanStart = getRamadanStartDate(year);
    }

    const diffMs = ramadanStart - today;
    const daysRemaining = Math.ceil(diffMs / ONE_DAY_MS);

    let message;
    if (daysRemaining === 0) {
      message = `Ramadan ${year} starts today!`;
    } else if (daysRemaining === 1) {
      message = `Ramadan ${year} starts tomorrow!`;
    } else {
      message = `${daysRemaining} days remaining until Ramadan ${year}`;
    }

    return {
      daysRemaining: daysRemaining,
      ramadanDate: ramadanStart,
      isRamadan: false,
      dayOfRamadan: null,
      ramadanYear: year,
      message: message
    };
  }

  // CommonJS export (for Node.js)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getRamadanCountdown, getRamadanStartDate };
  }

  // Browser global
  global.RamadanCountdown = {
    getRamadanCountdown: getRamadanCountdown,
    getRamadanStartDate: getRamadanStartDate
  };
})(typeof window !== 'undefined' ? window : globalThis);
