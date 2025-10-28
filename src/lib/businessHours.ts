// Business hours calculation utilities
// Hours: 8am-5pm (9 hours), Monday-Friday only
// Excludes US federal holidays

const US_HOLIDAYS_2024_2025 = [
  new Date('2024-01-01'), // New Year's Day
  new Date('2024-01-15'), // MLK Day
  new Date('2024-02-19'), // Presidents Day
  new Date('2024-05-27'), // Memorial Day
  new Date('2024-07-04'), // Independence Day
  new Date('2024-09-02'), // Labor Day
  new Date('2024-10-14'), // Columbus Day
  new Date('2024-11-11'), // Veterans Day
  new Date('2024-11-28'), // Thanksgiving
  new Date('2024-12-25'), // Christmas
  new Date('2025-01-01'), // New Year's Day
  new Date('2025-01-20'), // MLK Day
  new Date('2025-02-17'), // Presidents Day
  new Date('2025-05-26'), // Memorial Day
  new Date('2025-07-04'), // Independence Day
  new Date('2025-09-01'), // Labor Day
  new Date('2025-10-13'), // Columbus Day
  new Date('2025-11-11'), // Veterans Day
  new Date('2025-11-27'), // Thanksgiving
  new Date('2025-12-25'), // Christmas
];

const BUSINESS_DAY_START = 8; // 8am
const BUSINESS_DAY_END = 17; // 5pm
const BUSINESS_HOURS_PER_DAY = BUSINESS_DAY_END - BUSINESS_DAY_START; // 9 hours

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6; // Sunday or Saturday
}

export function isHoliday(date: Date): boolean {
  const dateStr = date.toISOString().split('T')[0];
  return US_HOLIDAYS_2024_2025.some(
    holiday => holiday.toISOString().split('T')[0] === dateStr
  );
}

export function isBusinessDay(date: Date): boolean {
  return !isWeekend(date) && !isHoliday(date);
}

export function getBusinessHour(date: Date): number {
  const hour = date.getHours();
  if (hour < BUSINESS_DAY_START) return BUSINESS_DAY_START;
  if (hour >= BUSINESS_DAY_END) return BUSINESS_DAY_END;
  return hour;
}

/**
 * Calculate business hours between two dates
 * Only counts hours between 8am-5pm on weekdays (excluding holidays)
 */
export function calculateBusinessHours(startDate: Date, endDate: Date): number {
  if (startDate >= endDate) return 0;

  let totalHours = 0;
  let currentDate = new Date(startDate);

  // Adjust start time to next business hour if needed
  if (!isBusinessDay(currentDate)) {
    currentDate = getNextBusinessDay(currentDate);
    currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
  } else {
    const hour = currentDate.getHours();
    if (hour < BUSINESS_DAY_START) {
      currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
    } else if (hour >= BUSINESS_DAY_END) {
      currentDate = getNextBusinessDay(currentDate);
      currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
    }
  }

  while (currentDate < endDate) {
    if (isBusinessDay(currentDate)) {
      const dayStart = new Date(currentDate);
      dayStart.setHours(BUSINESS_DAY_START, 0, 0, 0);
      
      const dayEnd = new Date(currentDate);
      dayEnd.setHours(BUSINESS_DAY_END, 0, 0, 0);

      const effectiveStart = currentDate > dayStart ? currentDate : dayStart;
      const effectiveEnd = endDate < dayEnd ? endDate : dayEnd;

      if (effectiveEnd > effectiveStart) {
        const hoursThisDay = (effectiveEnd.getTime() - effectiveStart.getTime()) / (1000 * 60 * 60);
        totalHours += hoursThisDay;
      }
    }

    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
    currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
  }

  return Math.max(0, totalHours);
}

function getNextBusinessDay(date: Date): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  
  while (!isBusinessDay(next)) {
    next.setDate(next.getDate() + 1);
  }
  
  return next;
}

/**
 * Add business hours to a date
 */
export function addBusinessHours(startDate: Date, hoursToAdd: number): Date {
  let remainingHours = hoursToAdd;
  let currentDate = new Date(startDate);

  // Move to next business hour if starting outside business hours
  if (!isBusinessDay(currentDate)) {
    currentDate = getNextBusinessDay(currentDate);
    currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
  } else {
    const hour = currentDate.getHours();
    if (hour < BUSINESS_DAY_START) {
      currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
    } else if (hour >= BUSINESS_DAY_END) {
      currentDate = getNextBusinessDay(currentDate);
      currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
    }
  }

  while (remainingHours > 0) {
    if (isBusinessDay(currentDate)) {
      const currentHour = currentDate.getHours();
      const hoursLeftInDay = BUSINESS_DAY_END - currentHour;

      if (remainingHours <= hoursLeftInDay) {
        currentDate.setHours(currentDate.getHours() + remainingHours);
        remainingHours = 0;
      } else {
        remainingHours -= hoursLeftInDay;
        currentDate = getNextBusinessDay(currentDate);
        currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
      }
    } else {
      currentDate = getNextBusinessDay(currentDate);
      currentDate.setHours(BUSINESS_DAY_START, 0, 0, 0);
    }
  }

  return currentDate;
}
