/**
 * Ramadan Countdown Calculator
 * Calculates days remaining until Ramadan
 * Works for any year - automatically determines Ramadan start date
 */

(function(global) {
  'use strict';

  // Approximate Gregorian dates for Ramadan 1st (based on expected lunar calendar)
  // These are estimates - actual dates depend on moon sighting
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

  /**
   * Get Ramadan start date for a given year
   * @param {number} year - Gregorian year
   * @returns {Date|null}
   */
  function getRamadanStartDate(year) {
    if (RAMADAN_DATES[year]) {
      return new Date(RAMADAN_DATES[year] + 'T00:00:00');
    }
    // Fallback: estimate using lunar cycle (approx 11 days earlier each year)
    // Base: 2024-03-11
    const baseYear = 2024;
    const baseDate = new Date('2024-03-11T00:00:00');
    const yearsDiff = year - baseYear;
    const estimated = new Date(baseDate);
    estimated.setDate(estimated.getDate() - (yearsDiff * 11));
    return estimated;
  }

  /**
   * Calculate days remaining until Ramadan
   * @param {Date} [fromDate] - Optional reference date (defaults to now)
   * @returns {object} - { daysRemaining, ramadanDate, isRamadan, message }
   */
  function getRamadanCountdown(fromDate) {
    const now = fromDate || new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Find the next Ramadan (could be this year or next)
    let year = today.getFullYear();
    let ramadanStart = getRamadanStartDate(year);

    // If Ramadan already started this year, check if we're still in it (30 days)
    const ramadanEnd = new Date(ramadanStart);
    ramadanEnd.setDate(ramadanEnd.getDate() + 30);

    if (today >= ramadanStart && today < ramadanEnd) {
      const dayOfRamadan = Math.floor((today - ramadanStart) / (1000 * 60 * 60 * 24)) + 1;
      return {
        daysRemaining: 0,
        ramadanDate: ramadanStart,
        isRamadan: true,
        dayOfRamadan: dayOfRamadan,
        message: `Ramadan Mubarak! Day ${dayOfRamadan} of Ramadan.`
      };
    }

    // If Ramadan has passed this year, use next year
    if (today >= ramadanEnd) {
      year += 1;
      ramadanStart = getRamadanStartDate(year);
    }

    // Calculate days remaining
    const diffMs = ramadanStart - today;
    const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    return {
      daysRemaining: daysRemaining,
      ramadanDate: ramadanStart,
      isRamadan: false,
      dayOfRamadan: null,
      message: daysRemaining === 1
        ? 'Ramadan starts tomorrow!'
        : `${daysRemaining} days remaining until Ramadan ${year}`
    };
  }

  // Export for Node.js / CommonJS
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getRamadanCountdown, getRamadanStartDate };
  }

  // Expose globally for browser / fetch usage
  global.RamadanCountdown = {
    getRamadanCountdown: getRamadanCountdown,
    getRamadanStartDate: getRamadanStartDate
  };

})(typeof window !== 'undefined' ? window : globalThis);
